(() => {
    const fireworkContainer = document.querySelector('.fireworks-container')
    const contentWrapper = document.querySelector('.content-wrapper')
    const headerEl = document.querySelector('#countdown-header')
    const newYearEl = document.querySelector('#new-year')
    const daysSpan = document.querySelector('#days')
    const hoursSpan = document.querySelector('#hours')
    const minutesSpan = document.querySelector('#minutes')
    const secondsSpan = document.querySelector('#seconds')
    const progressFill = document.querySelector('#year-progress-fill')
    const progressLabel = document.querySelector('#year-progress-label')
    const toggleBtn = document.querySelector('#toggle-fireworks')
    const musicBtn = document.querySelector('#toggle-music')
    const bgMusic = document.querySelector('#bg-music')
    const soundBtn = document.querySelector('#toggle-sound')
    const previewBtn = document.querySelector('#preview-celebration')
    const fullscreenBtn = document.querySelector('#toggle-fullscreen')

    const currentYear = new Date().getFullYear()
    const targetYear = currentYear + 1
    const yearStartDate = new Date(currentYear, 0, 1).getTime()
    const countToDate = new Date(targetYear, 0, 1).getTime()
    const totalYearMs = countToDate - yearStartDate
    newYearEl.textContent = targetYear

    const pad = (value) => String(value).padStart(2, '0')
    const lastValues = { days: '', hours: '', minutes: '', seconds: '', progress: '' }

    const renderTime = (days, hours, minutes, seconds) => {
        if (lastValues.days !== days) {
            daysSpan.textContent = days
            lastValues.days = days
        }
        if (lastValues.hours !== hours) {
            hoursSpan.textContent = hours
            lastValues.hours = hours
        }
        if (lastValues.minutes !== minutes) {
            minutesSpan.textContent = minutes
            lastValues.minutes = minutes
        }
        if (lastValues.seconds !== seconds) {
            secondsSpan.textContent = seconds
            lastValues.seconds = seconds
        }
    }

    const renderProgress = (now) => {
        const rawPct = ((now - yearStartDate) / totalYearMs) * 100
        const clampedPct = Math.min(100, Math.max(0, rawPct))
        const formatted = clampedPct.toFixed(2)
        if (lastValues.progress !== formatted) {
            progressFill.style.width = `${formatted}%`
            progressLabel.textContent = `${formatted}% of ${currentYear} complete`
            lastValues.progress = formatted
        }
    }

    const isCompactViewport = window.innerWidth < 768
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const baseFireworkOptions = {
        particles: isCompactViewport ? 120 : 200,
        delay: { min: 15, max: 30 }
    }

    const celebrationFireworkOptions = {
        particles: isCompactViewport ? 160 : 260,
        delay: { min: 8, max: 18 }
    }

    const fireworks = new Fireworks(fireworkContainer, {
        autoresize: true,
        speed: 3,
        acceleration: 1.04,
        friction: 0.96,
        gravity: 1.8,
        opacity: 0.45,
        particles: baseFireworkOptions.particles,
        explosion: isCompactViewport ? 6 : 8,
        delay: baseFireworkOptions.delay,
        mouse: {
            click: true,
            move: false,
            max: 3
        }
    })

    // Synthesized Web Audio firework bursts (no external audio files required)
    let audioCtx = null
    let soundEnabled = false
    let ambientSoundTimer = null

    const getAudioContext = () => {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext
            if (Ctx) {
                audioCtx = new Ctx()
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {})
        }
        return audioCtx
    }

    const playFireworkBurst = (volume = 0.18) => {
        if (!soundEnabled) return
        const ctx = getAudioContext()
        if (!ctx) return

        const duration = 0.55
        const sampleCount = Math.floor(ctx.sampleRate * duration)
        const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate)
        const data = buffer.getChannelData(0)
        for (let i = 0; i < sampleCount; i++) {
            const decay = Math.pow(1 - i / sampleCount, 2.4)
            data[i] = (Math.random() * 2 - 1) * decay
        }

        const noise = ctx.createBufferSource()
        noise.buffer = buffer

        const filter = ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.setValueAtTime(650 + Math.random() * 450, ctx.currentTime)
        filter.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + duration)

        const gain = ctx.createGain()
        gain.gain.setValueAtTime(volume, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)

        noise.connect(filter)
        filter.connect(gain)
        gain.connect(ctx.destination)
        noise.start()
    }

    const scheduleAmbientSound = () => {
        if (ambientSoundTimer !== null) {
            clearTimeout(ambientSoundTimer)
            ambientSoundTimer = null
        }
        if (!soundEnabled || !fireworks.isRunning || document.hidden) return

        const delayMs = isPreviewing
            ? 450 + Math.random() * 650
            : 900 + Math.random() * 1400
        ambientSoundTimer = window.setTimeout(() => {
            playFireworkBurst(0.12 + Math.random() * 0.08)
            scheduleAmbientSound()
        }, delayMs)
    }

    let userPaused = reducedMotionQuery.matches
    let musicEnabled = false
    let synthMusicTimer = null
    let synthNoteIndex = 0
    let isPreviewing = false
    let previewTargetTime = 0
    let timerId = null

    // Built-in "Auld Lang Syne" melody fallback if ./assets/audio/happy_new_year.mp3 cannot play
    const melodyNotes = [
        [261.63, 0.55], [349.23, 0.82], [349.23, 0.28], [349.23, 0.55], [440.0, 0.55],
        [392.0, 0.82], [349.23, 0.28], [392.0, 0.55], [440.0, 0.55],
        [349.23, 0.82], [349.23, 0.28], [440.0, 0.55], [523.25, 0.55],
        [587.33, 1.5], [0, 0.5],
        [587.33, 0.55], [523.25, 0.82], [440.0, 0.28], [440.0, 0.55], [349.23, 0.55],
        [392.0, 0.82], [349.23, 0.28], [392.0, 0.55], [440.0, 0.55],
        [349.23, 0.82], [293.66, 0.28], [293.66, 0.55], [261.63, 0.55],
        [349.23, 1.5], [0, 0.5]
    ]

    const stopSynthMelody = () => {
        if (synthMusicTimer !== null) {
            clearTimeout(synthMusicTimer)
            synthMusicTimer = null
        }
    }

    const playSynthNote = (freq, durationSec) => {
        const ctx = getAudioContext()
        if (!ctx || freq <= 0) return

        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, ctx.currentTime)

        gain.gain.setValueAtTime(0.001, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(0.065, ctx.currentTime + 0.04)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec * 0.95)

        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + durationSec)
    }

    const stepSynthMelody = () => {
        if (!musicEnabled || document.hidden) return
        const [freq, dur] = melodyNotes[synthNoteIndex]
        playSynthNote(freq, dur)
        synthNoteIndex = (synthNoteIndex + 1) % melodyNotes.length
        synthMusicTimer = window.setTimeout(stepSynthMelody, dur * 1000)
    }

    const syncMusicButton = () => {
        musicBtn.textContent = musicEnabled ? 'Music: On' : 'Music: Off'
        musicBtn.setAttribute('aria-pressed', String(musicEnabled))
    }

    const startMusic = () => {
        musicEnabled = true
        syncMusicButton()
        bgMusic.volume = 0.6
        bgMusic.play().then(() => {
            stopSynthMelody()
        }).catch(() => {
            if (musicEnabled) {
                stopSynthMelody()
                synthNoteIndex = 0
                stepSynthMelody()
            }
        })
    }

    const stopMusic = () => {
        musicEnabled = false
        bgMusic.pause()
        stopSynthMelody()
        syncMusicButton()
    }

    const toggleMusic = () => {
        if (musicEnabled) {
            stopMusic()
        } else {
            startMusic()
        }
    }

    const syncFireworksButton = () => {
        const running = !userPaused
        toggleBtn.textContent = running ? 'Pause Fireworks' : 'Play Fireworks'
        toggleBtn.setAttribute('aria-pressed', String(running))
    }

    const syncSoundButton = () => {
        soundBtn.textContent = soundEnabled ? 'Sound: On' : 'Sound: Off'
        soundBtn.setAttribute('aria-pressed', String(soundEnabled))
    }

    const syncPreviewButton = () => {
        previewBtn.textContent = isPreviewing ? 'Back to Countdown' : 'Preview Midnight'
        previewBtn.setAttribute('aria-pressed', String(isPreviewing))
    }

    const syncFullscreenButton = () => {
        const isFullscreen = Boolean(document.fullscreenElement)
        fullscreenBtn.textContent = isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'
        fullscreenBtn.setAttribute('aria-pressed', String(isFullscreen))
    }

    if (!userPaused) {
        fireworks.start()
    }
    syncFireworksButton()
    syncMusicButton()
    syncSoundButton()
    syncPreviewButton()
    syncFullscreenButton()

    const toggleFireworks = () => {
        userPaused = !userPaused
        if (userPaused) {
            fireworks.stop()
        } else {
            fireworks.start()
        }
        syncFireworksButton()
        scheduleAmbientSound()
    }

    const toggleSound = () => {
        soundEnabled = !soundEnabled
        if (soundEnabled) {
            getAudioContext()
            playFireworkBurst(0.16)
        }
        syncSoundButton()
        scheduleAmbientSound()
    }

    const toggleFullscreen = () => {
        if (!document.fullscreenEnabled) return
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {})
        } else {
            document.documentElement.requestFullscreen().catch(() => {})
        }
    }

    const enterCelebration = () => {
        headerEl.textContent = 'Happy New Year!'
        contentWrapper.classList.add('celebrating')
        renderTime('00', '00', '00', '00')
        progressFill.style.width = '100%'
        progressLabel.textContent = `100.00% • Welcome ${targetYear}!`
        lastValues.progress = '100.00'
        fireworks.setOptions(celebrationFireworkOptions)
        if (!userPaused && !fireworks.isRunning) {
            fireworks.start()
        }
        scheduleAmbientSound()
    }

    const exitCelebration = () => {
        headerEl.textContent = 'Countdown to new year'
        contentWrapper.classList.remove('celebrating')
        lastValues.progress = ''
        fireworks.setOptions(baseFireworkOptions)
        updateCountdown()
        scheduleAmbientSound()
    }

    const togglePreview = () => {
        isPreviewing = !isPreviewing
        syncPreviewButton()
        if (timerId !== null) {
            clearTimeout(timerId)
            timerId = null
        }
        if (isPreviewing) {
            previewTargetTime = Date.now() + 10_000
            headerEl.textContent = 'Countdown to new year'
            contentWrapper.classList.remove('celebrating')
            fireworks.setOptions(baseFireworkOptions)
            updateCountdown()
        } else {
            exitCelebration()
        }
    }

    toggleBtn.addEventListener('click', toggleFireworks)
    musicBtn.addEventListener('click', toggleMusic)
    soundBtn.addEventListener('click', toggleSound)
    previewBtn.addEventListener('click', togglePreview)
    fullscreenBtn.addEventListener('click', toggleFullscreen)

    if (!document.fullscreenEnabled) {
        fullscreenBtn.hidden = true
    }

    document.addEventListener('fullscreenchange', syncFullscreenButton)

    fireworkContainer.addEventListener('mousedown', () => {
        if (soundEnabled) {
            window.setTimeout(() => playFireworkBurst(0.2), 350)
        }
    })

    document.addEventListener('keydown', (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey) return
        const key = event.key.toLowerCase()
        if (event.code === 'Space' && document.activeElement?.tagName !== 'BUTTON') {
            event.preventDefault()
            toggleFireworks()
        } else if (key === 'b') {
            toggleMusic()
        } else if (key === 'm') {
            toggleSound()
        } else if (key === 'f') {
            toggleFullscreen()
        }
    })

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (fireworks.isRunning) {
                fireworks.stop()
            }
            if (ambientSoundTimer !== null) {
                clearTimeout(ambientSoundTimer)
                ambientSoundTimer = null
            }
            stopSynthMelody()
        } else {
            if (!userPaused && !fireworks.isRunning) {
                fireworks.start()
            }
            scheduleAmbientSound()
            if (musicEnabled && bgMusic.paused) {
                startMusic()
            }
        }
    })

    const updateCountdown = () => {
        const now = Date.now()
        const activeTarget = isPreviewing ? previewTargetTime : countToDate
        const distance = activeTarget - now

        if (distance <= 0) {
            enterCelebration()
            return
        }

        const totalSeconds = Math.ceil(distance / 1000)
        const days = pad(Math.floor(totalSeconds / 86400))
        const hours = pad(Math.floor((totalSeconds % 86400) / 3600))
        const minutes = pad(Math.floor((totalSeconds % 3600) / 60))
        const seconds = pad(totalSeconds % 60)

        renderTime(days, hours, minutes, seconds)

        if (isPreviewing) {
            const previewPct = Math.min(99.99, 100 - distance / 1000).toFixed(2)
            if (lastValues.progress !== previewPct) {
                progressFill.style.width = `${previewPct}%`
                progressLabel.textContent = `${previewPct}% of ${currentYear} complete`
                lastValues.progress = previewPct
            }
        } else {
            renderProgress(now)
        }

        const msUntilNextTick = isPreviewing
            ? Math.min(200, Math.max(20, distance % 1000 || 200))
            : 1000 - (now % 1000) + 10
        timerId = window.setTimeout(updateCountdown, msUntilNextTick)
    }

    updateCountdown()

    window.addEventListener('beforeunload', () => {
        if (timerId !== null) {
            clearTimeout(timerId)
        }
        if (ambientSoundTimer !== null) {
            clearTimeout(ambientSoundTimer)
        }
        stopSynthMelody()
        fireworks.stop()
    })
})()
