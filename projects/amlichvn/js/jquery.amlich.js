/**
 * jQuery.AmLich v0.2 - Âm lịch Việt Nam
 *
 * Astronomical lunar calendar calculation based on Ho Ngoc Duc's Vietnamese
 * Lunar Calendar algorithm (using astronomical formulas by Jean Meeus,
 * "Astronomical Algorithms", with no hardcoded century lookup tables).
 * Supports any year, configurable time zone (default UTC+7), bidirectional
 * Solar <-> Lunar conversion, standalone `window.AmLich` API, and `$.fn.amLich`.
 *
 * Original copyright (c) 2004-2006 Ho Ngoc Duc.
 * Modernized and improved 2026.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(typeof jQuery !== 'undefined' ? jQuery : null);
  } else {
    var api = factory(root.jQuery || root.$ || null);
    root.AmLich = api;
  }
})(typeof window !== 'undefined' ? window : this, function ($) {
  'use strict';

  var PI = Math.PI;
  var DEFAULT_TIMEZONE = 7;

  var CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mẹo', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  var TUAN = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  var GIO_HD = ['110100101100', '001101001011', '110011010010', '101100110100', '001011001101', '010010110011'];
  var TIETKHI = [
    'Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng',
    'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ',
    'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết',
    'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'
  ];
  var THANG = ['Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười một', 'Mười hai'];
  var DAYNAMES = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  var LE = {
    solar: [
      { d: 1, m: 1, i: 'Tết Dương lịch' },
      { d: 9, m: 1, i: 'Ngày Học sinh - Sinh viên Việt Nam' },
      { d: 3, m: 2, i: 'Ngày thành lập Đảng Cộng sản Việt Nam' },
      { d: 27, m: 2, i: 'Ngày Thầy thuốc Việt Nam' },
      { d: 8, m: 3, i: 'Ngày Quốc tế Phụ nữ' },
      { d: 26, m: 3, i: 'Ngày thành lập Đoàn TNCS Hồ Chí Minh' },
      { d: 21, m: 4, i: 'Ngày Sách Việt Nam' },
      { d: 30, m: 4, i: 'Ngày Thống nhất đất nước' },
      { d: 1, m: 5, i: 'Ngày Quốc tế Lao động' },
      { d: 15, m: 5, i: 'Ngày thành lập Đội TNTP Hồ Chí Minh' },
      { d: 19, m: 5, i: 'Ngày sinh của Chủ tịch Hồ Chí Minh' },
      { d: 1, m: 6, i: 'Ngày Quốc tế Thiếu nhi' },
      { d: 5, m: 6, i: 'Ngày Bác Hồ ra đi tìm đường cứu nước' },
      { d: 28, m: 6, i: 'Ngày Gia đình Việt Nam' },
      { d: 27, m: 7, i: 'Ngày Thương binh - Liệt sĩ' },
      { d: 19, m: 8, i: 'Ngày Cách mạng tháng Tám thành công' },
      { d: 2, m: 9, i: 'Ngày Quốc khánh' },
      { d: 13, m: 10, i: 'Ngày Doanh nhân Việt Nam' },
      { d: 20, m: 10, i: 'Ngày Phụ nữ Việt Nam' },
      { d: 20, m: 11, i: 'Ngày Nhà giáo Việt Nam' },
      { d: 22, m: 12, i: 'Ngày thành lập Quân đội Nhân dân Việt Nam' },
      { d: 24, m: 12, i: 'Đêm Giáng Sinh' }
    ],
    lunar: [
      { d: 1, m: 1, i: 'Tết Nguyên Đán' },
      { d: 15, m: 1, i: 'Tết Nguyên tiêu' },
      { d: 3, m: 3, i: 'Tết Hàn thực' },
      { d: 10, m: 3, i: 'Giỗ Tổ Hùng Vương' },
      { d: 15, m: 4, i: 'Lễ Phật Đản' },
      { d: 5, m: 5, i: 'Tết Đoan ngọ' },
      { d: 15, m: 7, i: 'Lễ Vu Lan' },
      { d: 15, m: 8, i: 'Tết Trung thu' },
      { d: 23, m: 12, i: 'Ông Táo chầu trời' }
    ]
  };

  function INT(d) {
    return Math.floor(d);
  }

  /** Represent a Vietnamese lunar date with Julian Day Number. */
  function LunarDate(dd, mm, yy, leap, jd) {
    this.day = dd;
    this.month = mm;
    this.year = yy;
    this.leap = leap ? 1 : 0;
    this.jd = jd;
  }

  /** Compute Julian Day Number from Gregorian/Julian calendar date. */
  function jdFromDate(dd, mm, yy) {
    var a = INT((14 - mm) / 12);
    var y = yy + 4800 - a;
    var m = mm + 12 * a - 3;
    var jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) {
      jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    }
    return jd;
  }

  /** Convert Julian Day Number back to [day, month, year]. */
  function jdToDate(jd) {
    var a, b, c;
    if (jd > 2299160) {
      a = jd + 32044;
      b = INT((4 * a + 3) / 146097);
      c = a - INT((b * 146097) / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    var d = INT((4 * c + 3) / 1461);
    var e = c - INT((1461 * d) / 4);
    var m = INT((5 * e + 2) / 153);
    var day = e - INT((153 * m + 2) / 5) + 1;
    var month = m + 3 - 12 * INT(m / 10);
    var year = b * 100 + d - 4800 + INT(m / 10);
    return [day, month, year];
  }

  /** Compute the k-th New Moon Julian Day (UT) using Jean Meeus's algorithm. */
  function NewMoon(k) {
    var T = k / 1236.85;
    var T2 = T * T;
    var T3 = T2 * T;
    var dr = PI / 180;
    var Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    var Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    var C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    var deltat;
    if (T < -11) {
      deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    } else {
      deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    }
    return Jd1 + C1 - deltat;
  }

  function getNewMoonDay(k, timeZone) {
    return INT(NewMoon(k) + 0.5 + timeZone / 24);
  }

  /** Compute Sun apparent longitude in radians for a given Julian Day. */
  function SunLongitude(jdn) {
    var T = (jdn - 2451545.0) / 36525;
    var T2 = T * T;
    var dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var theta = L0 + DL;
    var omega = 125.04 - 1934.136 * T;
    var lambda = theta - 0.00569 - 0.00478 * Math.sin(omega * dr);
    lambda = lambda * dr;
    lambda = lambda - PI * 2 * INT(lambda / (PI * 2));
    return lambda;
  }

  /** Return 0..11 solar longitude sector (for lunar month calculation). */
  function getSunLongitudeSector(dayNumber, timeZone) {
    return INT((SunLongitude(dayNumber - 0.5 - timeZone / 24) / PI) * 6);
  }

  /** Return 0..23 solar term (Tiết khí) index for a given Julian Day. */
  function getSolarTermIndex(dayNumber, timeZone) {
    return INT((SunLongitude(dayNumber - 0.5 - timeZone / 24) / PI) * 12);
  }

  function getLunarMonth11(yy, timeZone) {
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = INT(off / 29.530588853);
    var nm = getNewMoonDay(k, timeZone);
    var sunLong = getSunLongitudeSector(nm, timeZone);
    if (sunLong >= 9) {
      nm = getNewMoonDay(k - 1, timeZone);
    }
    return nm;
  }

  function getLeapMonthOffset(a11, timeZone) {
    var k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    var last = 0;
    var i = 1;
    var arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
    do {
      last = arc;
      i++;
      arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  /** Convert Solar (dd, mm, yyyy) to LunarDate. */
  function getLunarDate(dd, mm, yyyy, timeZone) {
    var tz = typeof timeZone === 'number' ? timeZone : DEFAULT_TIMEZONE;
    var dayNumber = jdFromDate(dd, mm, yyyy);
    var k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    var monthStart = getNewMoonDay(k + 1, tz);
    if (monthStart > dayNumber) {
      monthStart = getNewMoonDay(k, tz);
    }
    var a11 = getLunarMonth11(yyyy, tz);
    var b11 = a11;
    var lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yyyy;
      a11 = getLunarMonth11(yyyy - 1, tz);
    } else {
      lunarYear = yyyy + 1;
      b11 = getLunarMonth11(yyyy + 1, tz);
    }
    var lunarDay = dayNumber - monthStart + 1;
    var diff = INT((monthStart - a11) / 29);
    var lunarLeap = 0;
    var lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapMonthDiff = getLeapMonthOffset(a11, tz);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) {
          lunarLeap = 1;
        }
      }
    }
    if (lunarMonth > 12) {
      lunarMonth = lunarMonth - 12;
    }
    if (lunarMonth >= 11 && diff < 4) {
      lunarYear -= 1;
    }
    return new LunarDate(lunarDay, lunarMonth, lunarYear, lunarLeap, dayNumber);
  }

  /** Convert Lunar (lunarDay, lunarMonth, lunarYear, lunarLeap) to Solar [dd, mm, yyyy]. */
  function getSolarDate(lunarDay, lunarMonth, lunarYear, lunarLeap, timeZone) {
    var tz = typeof timeZone === 'number' ? timeZone : DEFAULT_TIMEZONE;
    var a11, b11;
    if (lunarMonth < 11) {
      a11 = getLunarMonth11(lunarYear - 1, tz);
      b11 = getLunarMonth11(lunarYear, tz);
    } else {
      a11 = getLunarMonth11(lunarYear, tz);
      b11 = getLunarMonth11(lunarYear + 1, tz);
    }
    var k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    var off = lunarMonth - 11;
    if (off < 0) {
      off += 12;
    }
    if (b11 - a11 > 365) {
      var leapOff = getLeapMonthOffset(a11, tz);
      var leapMonth = leapOff - 2;
      if (leapMonth < 0) {
        leapMonth += 12;
      }
      if (lunarLeap && lunarMonth !== leapMonth) {
        return [0, 0, 0];
      }
      if (lunarLeap || off >= leapOff) {
        off += 1;
      }
    }
    var monthStart = getNewMoonDay(k + off, tz);
    return jdToDate(monthStart + lunarDay - 1);
  }

  /** Get all LunarDate entries for a given solar month (1..12) and year. */
  function getMonth(mm, yy, timeZone) {
    var tz = typeof timeZone === 'number' ? timeZone : DEFAULT_TIMEZONE;
    var mm1 = mm < 12 ? mm + 1 : 1;
    var yy1 = mm < 12 ? yy : yy + 1;
    var jd1 = jdFromDate(1, mm, yy);
    var jd2 = jdFromDate(1, mm1, yy1);
    var days = jd2 - jd1;
    var result = [];
    for (var d = 1; d <= days; d++) {
      result.push(getLunarDate(d, mm, yy, tz));
    }
    return result;
  }

  function getYearCanChi(year) {
    return CAN[((year + 6) % 10 + 10) % 10] + ' ' + CHI[((year + 8) % 12 + 12) % 12];
  }

  function getCanChi(lunar) {
    var dayName = CAN[(lunar.jd + 9) % 10] + ' ' + CHI[(lunar.jd + 1) % 12];
    var monthName = CAN[(lunar.year * 12 + lunar.month + 3) % 10] + ' ' + CHI[(lunar.month + 1) % 12];
    if (lunar.leap === 1) {
      monthName += ' (N)';
    }
    var yearName = getYearCanChi(lunar.year);
    return [dayName, monthName, yearName];
  }

  function getDayName(lunarDate) {
    if (!lunarDate || lunarDate.day === 0) {
      return '';
    }
    var cc = getCanChi(lunarDate);
    return 'Ngày ' + cc[0] + ', tháng ' + cc[1] + ', năm ' + cc[2];
  }

  function getDayString(lunar, solarDay, solarMonth, solarYear) {
    var dayOfWeek = TUAN[(lunar.jd + 1) % 7];
    var s = dayOfWeek + ' ' + solarDay + '/' + solarMonth + '/' + solarYear;
    s += ' (Ngày ' + lunar.day + ' tháng ' + lunar.month;
    if (lunar.leap === 1) {
      s += ' nhuận';
    }
    return s;
  }

  function getTodayString(timeZone) {
    var now = new Date();
    var lunar = getLunarDate(now.getDate(), now.getMonth() + 1, now.getFullYear(), timeZone);
    return getDayString(lunar, now.getDate(), now.getMonth() + 1, now.getFullYear()) + ' năm ' + getYearCanChi(lunar.year) + ')';
  }

  function getPhatLich(ld, lm, ly) {
    return (lm > 4 || (lm === 4 && ld >= 15)) ? ly + 544 : ly + 543;
  }

  function getCanHour0(jd) {
    return CAN[((jd - 1) * 2) % 10];
  }

  function getTietKhi(jd, timeZone) {
    var tz = typeof timeZone === 'number' ? timeZone : DEFAULT_TIMEZONE;
    return TIETKHI[getSolarTermIndex(jd + 1, tz)];
  }

  function getGioHoangDao(jd) {
    var chiOfDay = (jd + 1) % 12;
    var gioHD = GIO_HD[chiOfDay % 6];
    var parts = [];
    for (var i = 0; i < 12; i++) {
      if (gioHD.charAt(i) === '1') {
        parts.push(CHI[i] + ' (' + ((i * 2 + 23) % 24) + '-' + ((i * 2 + 1) % 24) + ')');
      }
    }
    return parts.join(', ');
  }

  function findHolidays(list, dd, mm, suffix) {
    var matches = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].d === dd && list[i].m === mm) {
        matches.push(list[i].i + ' (' + list[i].d + '/' + list[i].m + ' ' + suffix + ')');
      }
    }
    return matches.join(', ');
  }

  function checkHolidaySolar(dd, mm) {
    return findHolidays(LE.solar, dd, mm, 'DL');
  }

  function checkHolidayLunar(dd, mm) {
    return findHolidays(LE.lunar, dd, mm, 'ÂL');
  }

  function getHolidayString(sd, sm, ld, lm) {
    var lunarH = checkHolidayLunar(ld, lm);
    var solarH = checkHolidaySolar(sd, sm);
    if (lunarH && solarH) {
      return lunarH + ', ' + solarH;
    }
    return lunarH || solarH || '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function buildDayInfo(lunar, sday, smonth, syear, timeZone) {
    var cc = getCanChi(lunar);
    return {
      solar: { day: sday, month: smonth, year: syear },
      lunar: lunar,
      dayOfWeek: TUAN[(lunar.jd + 1) % 7],
      canChi: { day: cc[0], month: cc[1], year: cc[2] },
      gioDau: getCanHour0(lunar.jd) + ' ' + CHI[0],
      tietKhi: getTietKhi(lunar.jd, timeZone),
      gioHoangDao: getGioHoangDao(lunar.jd),
      phatLich: getPhatLich(lunar.day, lunar.month, lunar.year),
      holiday: getHolidayString(sday, smonth, lunar.day, lunar.month)
    };
  }

  // ---- jQuery Plugin ----
  if ($) {
    $.fn.amLich = function (options) {
      return this.each(function () {
        var $container = $(this);
        var now = new Date();
        var todaySolar = {
          day: now.getDate(),
          month: now.getMonth() + 1,
          year: now.getFullYear()
        };

        var settings = $.extend({
          type: 'month',
          tableWidth: '100%',
          timeZone: DEFAULT_TIMEZONE,
          month: todaySolar.month,
          year: todaySolar.year,
          onSelect: null
        }, options);

        var state = {
          viewMonth: settings.month,
          viewYear: settings.year,
          selected: {
            day: todaySolar.day,
            month: todaySolar.month,
            year: todaySolar.year
          }
        };

        function isSelected(d, m, y) {
          return state.selected &&
            state.selected.day === d &&
            state.selected.month === m &&
            state.selected.year === y;
        }

        function renderDetailCardHtml(info, includeCloseBtn) {
          var leapLabel = info.lunar.leap === 1 ? ' nhuận' : '';
          var html = '';
          html += '<div class="amlich-detail-card">';
          if (includeCloseBtn) {
            html += '  <button type="button" class="amlich-detail-close" aria-label="Đóng chi tiết">&times;</button>';
          }
          html += '  <div class="amlich-detail-title">' + escapeHtml(info.dayOfWeek) + ', ' + info.solar.day + '/' + info.solar.month + '/' + info.solar.year + '</div>';
          html += '  <div class="amlich-detail-lunar">Âm lịch: <strong>' + info.lunar.day + '/' + info.lunar.month + leapLabel + '/' + info.lunar.year + '</strong> (' + escapeHtml(info.canChi.year) + ')</div>';
          html += '  <div class="amlich-detail-meta">';
          html += '    <span>Ngày <strong>' + escapeHtml(info.canChi.day) + '</strong></span> · ';
          html += '    <span>Tháng <strong>' + escapeHtml(info.canChi.month) + '</strong></span> · ';
          html += '    <span>Giờ đầu <strong>' + escapeHtml(info.gioDau) + '</strong></span>';
          html += '  </div>';
          html += '  <div class="amlich-detail-meta">';
          html += '    <span>Tiết <strong>' + escapeHtml(info.tietKhi) + '</strong></span> · ';
          html += '    <span>Phật lịch <strong>' + info.phatLich + '</strong></span>';
          html += '  </div>';
          if (info.holiday) {
            html += '  <div class="amlich-detail-holiday">' + escapeHtml(info.holiday) + '</div>';
          }
          html += '  <div class="amlich-detail-hoangdao"><strong>Giờ hoàng đạo:</strong> ' + escapeHtml(info.gioHoangDao) + '</div>';
          html += '</div>';
          return html;
        }

        function renderCalendarHeader(info) {
          var leapText = info.lunar.leap === 1 ? ' (N)' : '';
          var html = '';
          html += '<tr>\n';
          html += '  <td colspan="7" class="calendar-wrapper-cell">\n';
          html += '    <table class="calendar" border="0" cellpadding="4" cellspacing="0" width="100%">\n';
          html += '      <tbody>\n';
          html += '        <tr>\n';
          html += '          <td colspan="2" class="calendar-month">Tháng ' + info.solar.month + ' Năm ' + info.solar.year + '</td>\n';
          html += '        </tr>\n';
          html += '        <tr>\n';
          html += '          <td colspan="2" class="calendar-day">\n';
          html += '            <span class="day-num">' + info.solar.day + '</span><br>\n';
          html += '            <span class="day-tuan">' + escapeHtml(info.dayOfWeek) + '</span>\n';
          html += '          </td>\n';
          html += '        </tr>\n';
          html += '        <tr>\n';
          html += '          <td width="50%" class="calendar-b-left" valign="top">\n';
          html += '            <span class="lunar-month-name">Tháng ' + THANG[info.lunar.month - 1] + leapText + '</span><br>\n';
          html += '            <span class="lunar-day-num">' + info.lunar.day + '</span><br>\n';
          html += '            <span class="lunar-year-name"><strong>' + escapeHtml(info.canChi.year) + '</strong></span>\n';
          html += '          </td>\n';
          html += '          <td width="50%" class="calendar-b-right" valign="top">\n';
          html += '            <span>Ngày <strong>' + escapeHtml(info.canChi.day) + '</strong></span><br>\n';
          html += '            <span>Tháng <strong>' + escapeHtml(info.canChi.month) + '</strong></span><br>\n';
          html += '            <span>Giờ đầu <strong>' + escapeHtml(info.gioDau) + '</strong></span><br>\n';
          html += '            <span>Tiết <strong>' + escapeHtml(info.tietKhi) + '</strong></span><br>\n';
          html += '            <span>PL: <strong>' + info.phatLich + '</strong></span>\n';
          html += '          </td>\n';
          html += '        </tr>\n';
          if (info.holiday) {
            html += '        <tr class="calendar-holiday"><td colspan="2">' + escapeHtml(info.holiday) + '</td></tr>\n';
          } else {
            html += '        <tr class="calendar-holiday" style="display:none"></tr>\n';
          }
          html += '        <tr>\n';
          html += '          <td colspan="2" class="calendar-hoangdao">Giờ hoàng đạo: ' + escapeHtml(info.gioHoangDao) + '</td>\n';
          html += '        </tr>\n';
          html += '      </tbody>\n';
          html += '    </table>\n';
          html += '  </td>\n';
          html += '</tr>\n';
          return html;
        }

        function renderNavRow(mm, yy) {
          var prevMm = mm > 1 ? mm - 1 : 12;
          var prevYy = mm > 1 ? yy : yy - 1;
          var nextMm = mm < 12 ? mm + 1 : 1;
          var nextYy = mm < 12 ? yy : yy + 1;

          var html = '';
          html += '<tr>\n';
          html += '  <td colspan="2" class="navi-l">' +
            '<button type="button" class="amlich-nav-btn prev-year" data-yy="' + (yy - 1) + '" data-mm="' + mm + '" aria-label="Năm trước">&lsaquo;&lsaquo;</button>' +
            '<button type="button" class="amlich-nav-btn prev-month" data-yy="' + prevYy + '" data-mm="' + prevMm + '" aria-label="Tháng trước">&lsaquo;</button>' +
            '</td>\n';
          html += '  <td colspan="3" class="tenthang">' +
            '<span class="tenthang-label">' + mm + '/' + yy + '</span>' +
            '<button type="button" class="amlich-today-btn" title="Về ngày hôm nay">Hôm nay</button>' +
            '</td>\n';
          html += '  <td colspan="2" class="navi-r">' +
            '<button type="button" class="amlich-nav-btn next-month" data-yy="' + nextYy + '" data-mm="' + nextMm + '" aria-label="Tháng sau">&rsaquo;</button>' +
            '<button type="button" class="amlich-nav-btn next-year" data-yy="' + (yy + 1) + '" data-mm="' + mm + '" aria-label="Năm sau">&rsaquo;&rsaquo;</button>' +
            '</td>\n';
          html += '</tr>\n';
          return html;
        }

        function renderCell(lunarDate, solarDate, solarMonth, solarYear) {
          var cellClass = 'ngaythang';
          var solarClass = 't2t6';
          var lunarClass = 'am';
          var title = '';
          var dow = (lunarDate.jd + 1) % 7;

          if (dow === 0) {
            solarClass = 'cn';
          } else if (dow === 6) {
            solarClass = 't7';
          }

          var isToday = (solarDate === todaySolar.day && solarMonth === todaySolar.month && solarYear === todaySolar.year);
          if (isToday) {
            cellClass = 'homnay';
          }

          var lunarH = checkHolidayLunar(lunarDate.day, lunarDate.month);
          if (lunarH) {
            cellClass = isToday ? 'homnay' : 'leam';
            title = lunarH;
          }

          var solarH = checkHolidaySolar(solarDate, solarMonth);
          if (solarH) {
            cellClass = isToday ? 'homnay' : 'leduong';
            title = title ? title + ', ' + solarH : solarH;
          }

          if (!title) {
            title = getDayName(lunarDate);
          }

          if (lunarDate.day === 1 && lunarDate.month === 1) {
            cellClass = 'tet';
          }

          if (isSelected(solarDate, solarMonth, solarYear)) {
            cellClass += ' amlich-selected';
          }

          if (lunarDate.leap === 1) {
            lunarClass = 'am2';
          }

          var lunarLabel = String(lunarDate.day);
          if (solarDate === 1 || lunarDate.day === 1) {
            lunarLabel = lunarDate.day + '/' + lunarDate.month + (lunarDate.leap === 1 ? '<sup>N</sup>' : '');
          }

          var args = [
            lunarDate.day, lunarDate.month, lunarDate.year, lunarDate.leap,
            lunarDate.jd, solarDate, solarMonth, solarYear
          ].join(',');

          var html = '<td class="' + cellClass + '" title="' + escapeHtml(title) + '" data-args="' + args + '">\n';
          html += '  <div class="' + solarClass + '">' + solarDate + '</div>\n';
          html += '  <div class="' + lunarClass + '">' + lunarLabel + '</div>\n';
          html += '</td>\n';
          return html;
        }

        function renderMonthTable(mm, yy, mode) {
          var monthData = getMonth(mm, yy, settings.timeZone);
          if (!monthData.length) return '';

          var ld1 = monthData[0];
          var emptyCells = (ld1.jd + 1) % 7;
          var totalCells = emptyCells + monthData.length;
          var rows = Math.ceil(totalCells / 7);
          var widthAttr = settings.tableWidth ? ' style="width:' + escapeHtml(settings.tableWidth) + ';max-width:100%"' : '';

          var html = '<table class="amlich"' + widthAttr + '>\n<tbody>\n';
          if (mode === 'calendar') {
            var selLunar = getLunarDate(state.selected.day, state.selected.month, state.selected.year, settings.timeZone);
            var selInfo = buildDayInfo(selLunar, state.selected.day, state.selected.month, state.selected.year, settings.timeZone);
            html += renderCalendarHeader(selInfo);
            html += renderNavRow(mm, yy);
          } else if (mode === 'month') {
            html += renderNavRow(mm, yy);
          } else {
            html += '<tr>\n  <td colspan="7" class="tenthang">Tháng ' + mm + '/' + yy + '</td>\n</tr>\n';
          }

          html += '<tr>\n';
          for (var w = 0; w < 7; w++) {
            html += '  <td class="ngaytuan">' + DAYNAMES[w] + '</td>\n';
          }
          html += '</tr>\n';

          for (var i = 0; i < rows; i++) {
            html += '<tr>\n';
            for (var j = 0; j < 7; j++) {
              var k = 7 * i + j;
              if (k < emptyCells || k >= emptyCells + monthData.length) {
                html += '<td class="ngaytrong"><div class="cn">&nbsp;</div><div class="am">&nbsp;</div></td>\n';
              } else {
                var solarDay = k - emptyCells + 1;
                html += renderCell(monthData[k - emptyCells], solarDay, mm, yy);
              }
            }
            html += '</tr>\n';
          }
          html += '</tbody>\n</table>\n';
          return html;
        }

        function renderYearView(yy) {
          var yearName = 'Năm ' + getYearCanChi(yy) + ' ' + yy;
          var html = '<div class="amlich-year-wrap">\n';
          html += '<table class="amlich-year-grid" align="center">\n<tbody>\n';
          html += '<tr>\n';
          html += '  <td colspan="3" class="amlich-tennam">\n';
          html += '    <button type="button" class="amlich-nav-btn prev-year-view" data-yy="' + (yy - 1) + '" aria-label="Năm trước">&lsaquo;&lsaquo;</button>\n';
          html += '    <span class="amlich-year-title">' + escapeHtml(yearName) + '</span>\n';
          html += '    <button type="button" class="amlich-today-btn" title="Về năm hiện tại">Năm nay</button>\n';
          html += '    <button type="button" class="amlich-nav-btn next-year-view" data-yy="' + (yy + 1) + '" aria-label="Năm sau">&rsaquo;&rsaquo;</button>\n';
          html += '  </td>\n';
          html += '</tr>\n';
          for (var i = 1; i <= 12; i++) {
            if (i % 3 === 1) html += '<tr>\n';
            html += '<td class="amlich-year-cell">\n' + renderMonthTable(i, yy, 'year') + '</td>\n';
            if (i % 3 === 0) html += '</tr>\n';
          }
          html += '</tbody>\n</table>\n';
          html += '<div class="amlich-detail-slot"></div>\n';
          html += '</div>\n';
          return html;
        }

        function render() {
          var html = '';
          switch (settings.type) {
            case 'month':
              html = '<div class="amlich-month-wrap">' +
                renderMonthTable(state.viewMonth, state.viewYear, 'month') +
                '<div class="amlich-detail-slot"></div>' +
                '</div>';
              break;
            case 'year':
              html = renderYearView(state.viewYear);
              break;
            case 'calendar':
              html = renderMonthTable(state.viewMonth, state.viewYear, 'calendar');
              break;
            case 'text':
              html = '<span class="amlich-text">' + escapeHtml(getTodayString(settings.timeZone)) + '</span>';
              break;
          }
          $container.html(html);
        }

        // Unbind previous handlers for clean re-initialization
        $container.off('.amlich');

        $container.on('click.amlich', 'td[data-args]', function (e) {
          e.preventDefault();
          var raw = $(this).attr('data-args');
          if (!raw) return;

          var parts = raw.split(',');
          var dd = parseInt(parts[0], 10);
          var mm = parseInt(parts[1], 10);
          var yy = parseInt(parts[2], 10);
          var leap = parseInt(parts[3], 10);
          var jd = parseInt(parts[4], 10);
          var sday = parseInt(parts[5], 10);
          var smonth = parseInt(parts[6], 10);
          var syear = parseInt(parts[7], 10);

          state.selected = { day: sday, month: smonth, year: syear };
          $container.find('td.amlich-selected').removeClass('amlich-selected');
          $(this).addClass('amlich-selected');

          var lunar = new LunarDate(dd, mm, yy, leap, jd);
          var info = buildDayInfo(lunar, sday, smonth, syear, settings.timeZone);

          if (typeof settings.onSelect === 'function') {
            settings.onSelect.call(this, info);
          }

          if (settings.type === 'calendar') {
            var leapText = leap === 1 ? ' (N)' : '';
            $container.find('.calendar .calendar-month').text('Tháng ' + smonth + ' Năm ' + syear);
            $container.find('.calendar .calendar-day .day-num').text(sday);
            $container.find('.calendar .calendar-day .day-tuan').text(info.dayOfWeek);
            $container.find('.calendar .lunar-day-num').text(dd);
            $container.find('.calendar .lunar-month-name').text('Tháng ' + THANG[mm - 1] + leapText);
            $container.find('.calendar .lunar-year-name').html('<strong>' + escapeHtml(info.canChi.year) + '</strong>');
            var $holidayRow = $container.find('.calendar .calendar-holiday');
            if (info.holiday) {
              $holidayRow.html('<td colspan="2">' + escapeHtml(info.holiday) + '</td>').show();
            } else {
              $holidayRow.empty().hide();
            }
            $container.find('.calendar .calendar-hoangdao').text('Giờ hoàng đạo: ' + info.gioHoangDao);
            var rightHtml = '';
            rightHtml += '<span>Ngày <strong>' + escapeHtml(info.canChi.day) + '</strong></span><br>\n';
            rightHtml += '<span>Tháng <strong>' + escapeHtml(info.canChi.month) + '</strong></span><br>\n';
            rightHtml += '<span>Giờ đầu <strong>' + escapeHtml(info.gioDau) + '</strong></span><br>\n';
            rightHtml += '<span>Tiết <strong>' + escapeHtml(info.tietKhi) + '</strong></span><br>\n';
            rightHtml += '<span>PL: <strong>' + info.phatLich + '</strong></span>\n';
            $container.find('.calendar .calendar-b-right').html(rightHtml);
          } else if (settings.type === 'month' || settings.type === 'year') {
            $container.find('.amlich-detail-slot').html(renderDetailCardHtml(info, true));
          }
        });

        $container.on('click.amlich', '.amlich-detail-close', function () {
          $container.find('.amlich-detail-slot').empty();
        });

        $container.on('click.amlich', '.prev-year, .prev-month, .next-month, .next-year', function (e) {
          e.preventDefault();
          state.viewYear = parseInt($(this).attr('data-yy'), 10);
          state.viewMonth = parseInt($(this).attr('data-mm'), 10);
          render();
        });

        $container.on('click.amlich', '.prev-year-view, .next-year-view', function (e) {
          e.preventDefault();
          state.viewYear = parseInt($(this).attr('data-yy'), 10);
          render();
        });

        $container.on('click.amlich', '.amlich-today-btn', function (e) {
          e.preventDefault();
          var freshNow = new Date();
          todaySolar = {
            day: freshNow.getDate(),
            month: freshNow.getMonth() + 1,
            year: freshNow.getFullYear()
          };
          state.viewMonth = todaySolar.month;
          state.viewYear = todaySolar.year;
          state.selected = { day: todaySolar.day, month: todaySolar.month, year: todaySolar.year };
          render();
        });

        render();
      });
    };
  }

  /** Get upcoming solar and lunar holidays within the next 365 days from (dd, mm, yyyy). */
  function getUpcomingHolidays(dd, mm, yyyy, timeZone) {
    var tz = typeof timeZone === 'number' ? timeZone : DEFAULT_TIMEZONE;
    var startJd = jdFromDate(dd, mm, yyyy);
    var items = [];
    var i, sDate, sJd, lLunar, lSolar, lJd;

    for (i = 0; i < LE.solar.length; i++) {
      var sh = LE.solar[i];
      var sYear = yyyy;
      sJd = jdFromDate(sh.d, sh.m, sYear);
      if (sJd < startJd) {
        sYear += 1;
        sJd = jdFromDate(sh.d, sh.m, sYear);
      }
      items.push({
        name: sh.i,
        type: 'solar',
        solar: [sh.d, sh.m, sYear],
        lunar: null,
        jd: sJd,
        daysLeft: sJd - startJd
      });
    }

    var baseLunar = getLunarDate(dd, mm, yyyy, tz);
    for (i = 0; i < LE.lunar.length; i++) {
      var lh = LE.lunar[i];
      var lYear = baseLunar.year;
      lSolar = getSolarDate(lh.d, lh.m, lYear, 0, tz);
      lJd = jdFromDate(lSolar[0], lSolar[1], lSolar[2]);
      if (lJd < startJd) {
        lYear += 1;
        lSolar = getSolarDate(lh.d, lh.m, lYear, 0, tz);
        lJd = jdFromDate(lSolar[0], lSolar[1], lSolar[2]);
      }
      items.push({
        name: lh.i,
        type: 'lunar',
        solar: lSolar,
        lunar: [lh.d, lh.m, lYear],
        jd: lJd,
        daysLeft: lJd - startJd
      });
    }

    items.sort(function (a, b) {
      return a.daysLeft - b.daysLeft;
    });
    return items;
  }

  return {
    LunarDate: LunarDate,
    TUAN: TUAN,
    THANG: THANG,
    DAYNAMES: DAYNAMES,
    holidays: LE,
    jdFromDate: jdFromDate,
    jdToDate: jdToDate,
    getLunarDate: getLunarDate,
    getSolarDate: getSolarDate,
    getMonth: getMonth,
    getCanChi: getCanChi,
    getYearCanChi: getYearCanChi,
    getDayName: getDayName,
    getDayString: getDayString,
    getTodayString: getTodayString,
    getPhatLich: getPhatLich,
    getCanHour0: getCanHour0,
    getTietKhi: getTietKhi,
    getGioHoangDao: getGioHoangDao,
    getHolidays: getHolidayString,
    checkHolidaySolar: checkHolidaySolar,
    checkHolidayLunar: checkHolidayLunar,
    buildDayInfo: buildDayInfo,
    getUpcomingHolidays: getUpcomingHolidays
  };
});
