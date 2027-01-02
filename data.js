window.SITE_DATA = {
 "site_title": "香港賽馬量化分析系統",
 "site_subtitle": "HK Racing Analytics",
 "updated_at": "2027-01-02 08:30 HKT",
 "framework_version": "hkjc-racing-v1.2",
 "honesty": "紙上分析工具，唔登入投注戶口、唔落注、唔保證盈利。回測顯示跟市場揀馬長遠紙上仍蝕約18%（派彩扣減所致）；工具價值係紀律、量度同覆盤，唔係預測優勢。所有金額如有顯示均為紙上假設，除非用戶報告實際投注。",
 "next_meeting": {
  "date": "2027-01-06",
  "weekday": "星期三",
  "venue": "HV",
  "venue_zh": "跑馬地",
  "course": "B 賽道（向後移欄）",
  "status": "awaiting_preliminary",
  "races": [
   {
    "race_no": 1,
    "start_time_hkt": "18:40"
   },
   {
    "race_no": 2,
    "start_time_hkt": "19:10"
   },
   {
    "race_no": 3,
    "start_time_hkt": "19:40"
   },
   {
    "race_no": 4,
    "start_time_hkt": "20:10"
   },
   {
    "race_no": 5,
    "start_time_hkt": "20:40"
   },
   {
    "race_no": 6,
    "start_time_hkt": "21:10"
   },
   {
    "race_no": 7,
    "start_time_hkt": "21:45"
   },
   {
    "race_no": 8,
    "start_time_hkt": "22:15"
   },
   {
    "race_no": 9,
    "start_time_hkt": "22:50"
   }
  ],
  "races_count": 9,
  "first_race_expected_hkt": "18:40",
  "prelim_at": "2027-01-06 16:30 HKT 前後",
  "monitor_from": "2027-01-06 17:52 HKT 起每 8 分鐘"
 },
 "calibration": {
  "backtest": {
   "window": "2024-09-01 起官方數據",
   "races": 1987,
   "runners": 24559,
   "favourite_pred_pct": 29.5,
   "favourite_actual_pct": 30.9,
   "bins": [
    {
     "lo": 0.0,
     "hi": 0.02,
     "n": 5739,
     "pred_pct": 1.1,
     "actual_pct": 1.0,
     "ci95_pp": 0.3,
     "wins": 58
    },
    {
     "lo": 0.02,
     "hi": 0.05,
     "n": 5913,
     "pred_pct": 3.3,
     "actual_pct": 3.1,
     "ci95_pp": 0.4,
     "wins": 182
    },
    {
     "lo": 0.05,
     "hi": 0.08,
     "n": 3796,
     "pred_pct": 6.2,
     "actual_pct": 6.1,
     "ci95_pp": 0.8,
     "wins": 231
    },
    {
     "lo": 0.08,
     "hi": 0.12,
     "n": 3815,
     "pred_pct": 9.5,
     "actual_pct": 9.3,
     "ci95_pp": 0.9,
     "wins": 356
    },
    {
     "lo": 0.12,
     "hi": 0.17,
     "n": 2291,
     "pred_pct": 14.3,
     "actual_pct": 15.1,
     "ci95_pp": 1.5,
     "wins": 345
    },
    {
     "lo": 0.17,
     "hi": 0.23,
     "n": 1404,
     "pred_pct": 19.7,
     "actual_pct": 20.4,
     "ci95_pp": 2.1,
     "wins": 286
    },
    {
     "lo": 0.23,
     "hi": 0.3,
     "n": 858,
     "pred_pct": 26.0,
     "actual_pct": 26.1,
     "ci95_pp": 2.9,
     "wins": 224
    },
    {
     "lo": 0.3,
     "hi": 0.4,
     "n": 455,
     "pred_pct": 33.8,
     "actual_pct": 34.7,
     "ci95_pp": 4.4,
     "wins": 158
    },
    {
     "lo": 0.4,
     "hi": 1.01,
     "n": 288,
     "pred_pct": 50.4,
     "actual_pct": 52.1,
     "ci95_pp": 5.7,
     "wins": 150
    }
   ]
  },
  "live": {
   "races_reviewed": 60,
   "picks": 300,
   "bins": [
    {
     "lo": 0.0,
     "hi": 0.02,
     "n": 0,
     "pred_pct": null,
     "actual_pct": null,
     "ci95_pp": null,
     "wins": 0
    },
    {
     "lo": 0.02,
     "hi": 0.05,
     "n": 3,
     "pred_pct": 4.6,
     "actual_pct": 0.0,
     "ci95_pp": 28.1,
     "wins": 0
    },
    {
     "lo": 0.05,
     "hi": 0.08,
     "n": 24,
     "pred_pct": 7.0,
     "actual_pct": 8.3,
     "ci95_pp": 11.8,
     "wins": 2
    },
    {
     "lo": 0.08,
     "hi": 0.12,
     "n": 122,
     "pred_pct": 9.6,
     "actual_pct": 10.7,
     "ci95_pp": 5.5,
     "wins": 13
    },
    {
     "lo": 0.12,
     "hi": 0.17,
     "n": 74,
     "pred_pct": 14.1,
     "actual_pct": 14.9,
     "ci95_pp": 8.1,
     "wins": 11
    },
    {
     "lo": 0.17,
     "hi": 0.23,
     "n": 40,
     "pred_pct": 20.0,
     "actual_pct": 12.5,
     "ci95_pp": 10.3,
     "wins": 5
    },
    {
     "lo": 0.23,
     "hi": 0.3,
     "n": 27,
     "pred_pct": 25.4,
     "actual_pct": 29.6,
     "ci95_pp": 16.3,
     "wins": 8
    },
    {
     "lo": 0.3,
     "hi": 0.4,
     "n": 6,
     "pred_pct": 33.0,
     "actual_pct": 16.7,
     "ci95_pp": 26.7,
     "wins": 1
    },
    {
     "lo": 0.4,
     "hi": 1.01,
     "n": 4,
     "pred_pct": 48.9,
     "actual_pct": 25.0,
     "ci95_pp": 32.7,
     "wins": 1
    }
   ],
   "note": "即時累計只計名單馬（臨場版 picks），樣本細，僅供參考"
  },
  "method": "市場機率 = 獨贏賠率倒數全場歸一化；分組比較預測機率 vs 實際勝出頻率，附 95% 區間（Wilson score）"
 },
 "walkforward": {
  "protocol": "meeting-blocked expanding window; features strictly prior-date (purge by construction); embargo: parameter selection must end >=1 meeting before test meeting; meeting-clustered SE; multiple-testing corrected bar; log-loss means over winner rows (dead-heat races contribute one row per winner)",
  "primary_from": "2024-09-01",
  "test_from": "2025-03-01",
  "test_races": 1522,
  "test_winner_rows": 1525,
  "test_dead_heat_races": 3,
  "test_meetings": 155,
  "market_ll": 2.0387,
  "challengers": {
   "p_fund_t4": {
    "mean_ll": 2.3687,
    "diff_vs_market": 0.33,
    "se_clustered": 0.0189,
    "z_clustered": 17.43,
    "se_naive": 0.0178,
    "z_naive": 18.49,
    "verdict_corrected": {
     "z": -17.432,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.0,
     "adjusted_p": 0.0,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   },
   "p_fund_t1": {
    "mean_ll": 3.3025,
    "diff_vs_market": 1.2638,
    "se_clustered": 0.0437,
    "z_clustered": 28.91,
    "se_naive": 0.0456,
    "z_naive": 27.71,
    "verdict_corrected": {
     "z": -28.909,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.0,
     "adjusted_p": 0.0,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   },
   "p_blend05": {
    "mean_ll": 2.0416,
    "diff_vs_market": 0.0029,
    "se_clustered": 0.0009,
    "z_clustered": 3.23,
    "se_naive": 0.0009,
    "z_naive": 3.33,
    "verdict_corrected": {
     "z": -3.228,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.001248397401621304,
     "adjusted_p": 0.004984246410111859,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   },
   "p_blend35": {
    "mean_ll": 2.2368,
    "diff_vs_market": 0.1981,
    "se_clustered": 0.0145,
    "z_clustered": 13.62,
    "se_naive": 0.0151,
    "z_naive": 13.12,
    "verdict_corrected": {
     "z": -13.617,
     "n_variants": 4,
     "required_z": 2.498,
     "p_value": 0.0,
     "adjusted_p": 0.0,
     "passes_corrected_bar": false,
     "passes_naive_bar": false
    },
    "challenger_beats_market_corrected": false,
    "market_advantage_significant_corrected": true
   }
  },
  "n_challengers": 4
 },
 "meetings": [
  {
   "date": "2026-12-16",
   "venue": "HV",
   "venue_zh": "跑馬地",
   "races": [
    {
     "race_no": 1,
     "start_time_hkt": "18:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "北極之錶",
         "market_prob": 17.4,
         "market_rank": 1,
         "place_prob": 47.8,
         "fundamental_rank": 3,
         "odds": 4.7,
         "place_odds": 1.8,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（17.4%，獨贏4.7）；基本面參考排名第3；2次入三甲（4/3/3/6/9/4）；4檔、負135磅、評分40，艾兆禮／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "幸運同行",
         "market_prob": 14.9,
         "market_rank": 2,
         "place_prob": 42.4,
         "fundamental_rank": 10,
         "odds": 5.5,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.9%，獨贏5.5）；基本面參考排名第10；1次入三甲（6/4/3/4/7/13）；10檔、負115磅、評分19，楊明綸／蔡約翰",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "競駿勇士",
         "market_prob": 13.7,
         "market_rank": 3,
         "place_prob": 39.6,
         "fundamental_rank": 1,
         "odds": 6.0,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.7%，獨贏6.0）；基本面參考排名第1；近6仗1勝、2次入三甲（1/2/6/7/12/7）；12檔、負130磅、評分35，田泰安／方嘉柏",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "連連好運",
         "market_prob": 12.0,
         "market_rank": 4,
         "place_prob": 35.7,
         "fundamental_rank": 2,
         "odds": 6.8,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.0%，獨贏6.8）；基本面參考排名第2；近6仗1勝、1次入三甲（5/4/12/7/1/6）；8檔、負131磅、評分36，黎應揚／文家良；爆冷訊號：基本面參考第2高過市場第4；位置概率36%唔低",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "架勢奇爸",
         "market_prob": 8.6,
         "market_rank": 5,
         "place_prob": 26.8,
         "fundamental_rank": 9,
         "odds": 9.5,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.6%，獨贏9.5）；基本面參考排名第9；2次入三甲（7/3/2/11/5/6）；11檔、負118磅、評分23，紀仁安／告東尼；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第9，同市場睇法有分歧；11檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係2號北極之錶（開盤至今+4.7pp）；下午至今最大郁動係2號北極之錶（+0.83pp）。獨贏池HK$3,914,286，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "北極之錶",
         "market_prob": 22.5,
         "market_rank": 1,
         "place_prob": 57.7,
         "fundamental_rank": 3,
         "odds": 3.6,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.5%，獨贏3.6）；基本面參考排名第3；2次入三甲（4/3/3/6/9/4）；4檔、負135磅、評分40，艾兆禮／廖康銘；落飛標籤無明顯變化（T-30至今-0.17pp；初步版至今+5.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "幸運同行",
         "market_prob": 13.3,
         "market_rank": 2,
         "place_prob": 39.3,
         "fundamental_rank": 10,
         "odds": 6.1,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.3%，獨贏6.1）；基本面參考排名第10；1次入三甲（6/4/3/4/7/13）；10檔、負115磅、評分19，楊明綸／蔡約翰；落飛標籤無明顯變化（T-30至今-0.32pp；初步版至今-1.6pp）",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "競駿勇士",
         "market_prob": 12.9,
         "market_rank": 3,
         "place_prob": 38.2,
         "fundamental_rank": 1,
         "odds": 6.3,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.9%，獨贏6.3）；基本面參考排名第1；近6仗1勝、2次入三甲（1/2/6/7/12/7）；12檔、負130磅、評分35，田泰安／方嘉柏；落飛標籤無明顯變化（T-30至今+0.11pp；初步版至今-0.8pp）",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "連連好運",
         "market_prob": 11.0,
         "market_rank": 4,
         "place_prob": 33.4,
         "fundamental_rank": 2,
         "odds": 7.4,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.0%，獨贏7.4）；基本面參考排名第2；近6仗1勝、1次入三甲（5/4/12/7/1/6）；8檔、負131磅、評分36，黎應揚／文家良；落飛標籤無明顯變化（T-30至今+0.06pp；初步版至今-1.1pp）；爆冷訊號：基本面參考第2高過市場第4",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "架勢奇爸",
         "market_prob": 8.5,
         "market_rank": 5,
         "place_prob": 26.9,
         "fundamental_rank": 9,
         "odds": 9.5,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.5%，獨贏9.5）；基本面參考排名第9；2次入三甲（7/3/2/11/5/6）；11檔、負118磅、評分23，紀仁安／告東尼；落飛標籤無明顯變化（T-30至今+0.03pp；初步版至今-0.1pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第9，同市場睇法有分歧；11檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 18:33，18:34發出）：市場頭5同初步版一致（三甲主力2號12號5號、冷門備選4號11號）。初步版至今最大升幅係2號北極之錶（+5.1pp，標籤中落飛）；T-30至今最大郁動係8號多利神駒（+0.56pp）。獨贏池HK$8,532,046；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項「--」，無退出/後備/換騎師/裝備變更；6號光明傳承超磅2磅至131磅（初步版前已知，news_adj=0）。",
       "data_as_of": "2026-12-16T18:33+08:00",
       "issued_at": "2026-12-16T18:34:52+08:00"
      }
     ],
     "race_info": "蒼鷺讓賽 2200米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 12,
      "winner_name": "幸運同行",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍12號幸運同行屬三甲主力（臨場排名第2），3+2覆蓋命中；頭3名有2匹入正式名單（12號、5號），亞軍1號機緣燦爛（臨場第11、52倍）喺名單外。臨場版同初步版頭5名單一致，冠軍排名同為第2，臨場更新冇改善排名；基本面參考將冠軍排第10，呢場差過市場。樣本只有1場，未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 12號幸運同行；2: 1號機緣燦爛；3: 5號競駿勇士；4: 7號型到爆；5: 4號連連好運；6: 8號多利神駒；7: 6號光明傳承",
      "note": "冠軍12號幸運同行（三甲主力、臨場第2、T-3獨贏6.1、最終4.9）勝出；首選2號北極之錶未入頭4名，top1未中。臨場版log loss 2.0186、Brier 0.8548；初步版log loss 1.9042（冠軍初步概率較高，呢場初步版分數較好）；基本面參考log loss 2.9570、冠軍排第10，差過市場。教訓：1場樣本只作記錄，尾段12號由6.1落飛至4.9勝出係尾段資金量度嘅第一個數據點，未達改決策點門檻。",
      "correction_note": "",
      "steam_note": "臨場落飛（T-30參考）全場「無明顯變化」、強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。初步版至今中落飛只有2號北極之錶，未入頭4名。尾段（臨場版至18:41最終賠率）中落飛4號、8號、12號：12號勝出，4號、8號未入頭4名；尾段組別實際1勝對T-3預期0.316勝（n=3，樣本極細，只記錄）。最終市場將冠軍仍排第2，log loss 1.7871 對臨場版 2.0186，尾段資金呢場輕微跑贏T-3預期，但1場唔構成證據。尾段頭5換位（8號入、11號出）兩匹都未入頭4名，對賽果無影響。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項「--」，6號光明傳承超磅2磅屬初步版前已知、調整0，6號未入頭4名。無臨場更正觸發（名單內馬匹無退出/換騎師），更正規則呢場未受考驗。",
      "rank_prelim": 2,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 2.018617,
      "logloss_correction": null,
      "logloss_market": 2.018617,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "北極之錶",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "幸運同行",
         "rank": 2,
         "pos": 1,
         "win_div": 49.0,
         "pla_div": 18.0
        },
        {
         "horse_no": 5,
         "horse_name": "競駿勇士",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 25.5
        },
        {
         "horse_no": 4,
         "horse_name": "連連好運",
         "rank": 4,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "架勢奇爸",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          5,
          12
         ],
         "names": [
          "競駿勇士",
          "幸運同行"
         ],
         "div": 74.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 49.0,
        "payout_pla": 43.5,
        "payout_total": 92.5,
        "net": -7.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 2,
     "start_time_hkt": "19:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 9,
         "horse_name": "飈誌",
         "market_prob": 15.7,
         "market_rank": 1,
         "place_prob": 43.4,
         "fundamental_rank": 2,
         "odds": 5.2,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（15.7%，獨贏5.2）；基本面參考排名第2；2次入三甲（9/3/11/3/13/6）；3檔、負128磅、評分33，麥文堅／黎昭昇",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 4,
         "horse_name": "辣得金",
         "market_prob": 12.7,
         "market_rank": 2,
         "place_prob": 36.7,
         "fundamental_rank": 1,
         "odds": 6.4,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.7%，獨贏6.4）；基本面參考排名第1；近6仗1勝、2次入三甲（8/9/5/1/6/2）；2檔、負132磅、評分37，袁幸堯／巫偉傑",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "佳佳友",
         "market_prob": 11.5,
         "market_rank": 3,
         "place_prob": 33.7,
         "fundamental_rank": 3,
         "odds": 7.1,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.5%，獨贏7.1）；基本面參考排名第3；1次入三甲（2/9/11/6/8/7）；8檔、負135磅、評分40，黃寶妮／韋達",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "洛河",
         "market_prob": 10.9,
         "market_rank": 4,
         "place_prob": 32.1,
         "fundamental_rank": 5,
         "odds": 7.5,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.9%，獨贏7.5）；基本面參考排名第5；2次入三甲（11/6/6/2/11/3）；5檔、負122磅、評分27，杜苑欣／丁冠豪；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "陸小鳳",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 25.2,
         "fundamental_rank": 7,
         "odds": 9.9,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏9.9）；基本面參考排名第7；1次入三甲（3/13/5/9/14/10）；7檔、負125磅、評分30，金誠剛／葉楚航；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係5號首駿（開盤至今+2.0pp）；下午至今最大郁動係5號首駿（+0.92pp）。獨贏池HK$2,700,466，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 9,
         "horse_name": "飈誌",
         "market_prob": 17.0,
         "market_rank": 1,
         "place_prob": 46.5,
         "fundamental_rank": 2,
         "odds": 4.8,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（17.0%，獨贏4.8）；基本面參考排名第2；2次入三甲（9/3/11/3/13/6）；3檔、負128磅、評分33，麥文堅／黎昭昇；落飛標籤無明顯變化（T-30至今-0.29pp；初步版至今+1.3pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "佳佳友",
         "market_prob": 14.0,
         "market_rank": 2,
         "place_prob": 40.1,
         "fundamental_rank": 3,
         "odds": 5.8,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.0%，獨贏5.8）；基本面參考排名第3；1次入三甲（2/9/11/6/8/7）；8檔、負135磅、評分40，黃寶妮／韋達；落飛標籤中落飛（T-30至今+2.45pp；初步版至今+2.6pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "辣得金",
         "market_prob": 13.3,
         "market_rank": 3,
         "place_prob": 38.5,
         "fundamental_rank": 1,
         "odds": 6.1,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.3%，獨贏6.1）；基本面參考排名第1；近6仗1勝、2次入三甲（8/9/5/1/6/2）；2檔、負132磅、評分37，袁幸堯／巫偉傑；落飛標籤無明顯變化（T-30至今+0.05pp；初步版至今+0.6pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "洛河",
         "market_prob": 10.6,
         "market_rank": 4,
         "place_prob": 31.7,
         "fundamental_rank": 5,
         "odds": 7.7,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.6%，獨贏7.7）；基本面參考排名第5；2次入三甲（11/6/6/2/11/3）；5檔、負122磅、評分27，杜苑欣／丁冠豪；落飛標籤無明顯變化（T-30至今-0.10pp；初步版至今-0.3pp）；爆冷訊號：位置概率32%唔低",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "陸小鳳",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.2,
         "fundamental_rank": 7,
         "odds": 10.0,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第7；1次入三甲（3/13/5/9/14/10）；7檔、負125磅、評分30，金誠剛／葉楚航；落飛標籤無明顯變化（T-30至今+0.03pp；初步版至今-0.1pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 19:02，19:05發出）：市場頭5名單同初步版相同、次序有變（三甲主力9號1號4號、冷門備選11號10號）。初步版至今最大升幅係1號佳佳友（+2.6pp，標籤中落飛）；T-30至今最大郁動係1號佳佳友（+2.45pp）。獨贏池HK$8,009,889；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項「--」，無退出/後備/換騎師/裝備變更；7號增旺超磅1磅至130磅、10號陸小鳳超磅2磅至127磅（初步版前已知，news_adj=0）。",
       "data_as_of": "2026-12-16T19:02+08:00",
       "issued_at": "2026-12-16T19:05:56+08:00"
      }
     ],
     "race_info": "雲雀讓賽 1000米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "經典多寶",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍2號經典多寶屬名單外（臨場排名第8、基本面參考第9、最終15倍），3+2覆蓋未中；頭3名只有1號佳佳友（三甲主力）入正式名單，首選9號飈誌跑第9名。市場同基本面都冇捉到冠軍，屬3+2覆蓋率設計預期內約21.3%落空嘅樣本。累計2場：三甲主力命中1場、3+2覆蓋1場（50%，基線60.9%/78.7%，樣本極細），未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 2號經典多寶；2: 1號佳佳友；3: 7號增旺；4: 4號辣得金；5: 10號陸小鳳；6: 11號洛河；7: 12號千杯；8: 8號精算奕然；9: 9號飈誌；10: 6號喆喆友福；11: 3號廚神；12: 5號首駿",
      "note": "冠軍2號經典多寶（名單外、臨場第8、T-3獨贏14.0、最終15.5，獨贏派155.00）勝出；亞軍1號佳佳友（三甲主力）、季軍7號增旺（名單外）、殿軍4號辣得金（三甲主力）；首選9號飈誌跑第9名，top1未中。臨場版log loss 2.8444、Brier 0.9878；初步版log loss 2.6901（冠軍初步排第6）；基本面參考log loss 3.0346、冠軍排第9，呢場同市場一樣冇訊號。教訓：15倍冷門兼尾段輕微退熱（14→15.5）勝出，市場同基本面都冇捉到；2場樣本只作記錄，未達改方向門檻。更正：原覆盤誤報4號冠軍，已按官方賽果更正（見correction_reason）。",
      "correction_note": "賽果更正（19:35）：原覆盤誤讀冠軍為4號辣得金，已按官方賽果更正為2號經典多寶並重算全部指標；臨場版名單本身無更正（無退出/換騎師觸發）。",
      "steam_note": "臨場落飛（T-30參考）中落飛只有1號佳佳友（+2.45pp），跑第2名（位置命中）；強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。尾段（臨場版19:02至19:18最終賠率）：5號首駿16→7.6、7號增旺13→6.7、4號辣得金6.1→5.5落飛，9號飈誌4.8→7.5退熱；尾段中落飛以上組別[5, 7]實際0勝對T-3預期0.114勝（n=2；7號跑第3、5號跑第12包尾）。冠軍2號尾段輕微退熱（14→15.5，概率5.82%→5.44%）。最終市場log loss 2.9110 差過臨場版 2.8444，尾段資金呢場冇跑贏T-3預期；累計2場尾段組別1勝對預期0.430勝（n=5），只記錄，未達改決策點門檻。臨場版按更正規則不變係正確處理（無已核實退出/換騎師，唔觸發更正）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項「--」；7號增旺超磅1磅、10號陸小鳳超磅2磅屬初步版前已知、調整0，7號跑第3名、10號跑第5名。無臨場更正觸發（名單內馬匹無退出/換騎師；19:05尾段檢查騎師逐匹一致），更正規則呢場未受考驗。",
      "rank_prelim": 6,
      "rank_live": 8,
      "rank_correction": null,
      "rank_market": 8,
      "logloss_live": 2.844437,
      "logloss_correction": null,
      "logloss_market": 2.844437,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 9,
         "horse_name": "飈誌",
         "rank": 1,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "佳佳友",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 25.0
        },
        {
         "horse_no": 4,
         "horse_name": "辣得金",
         "rank": 3,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "洛河",
         "rank": 4,
         "pos": 6,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 10,
         "horse_name": "陸小鳳",
         "rank": 5,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 25.0,
        "payout_total": 25.0,
        "net": -75.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 3,
     "start_time_hkt": "19:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "靖哥哥",
         "market_prob": 28.8,
         "market_rank": 1,
         "place_prob": 67.9,
         "fundamental_rank": 1,
         "odds": 2.8,
         "place_odds": 1.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（28.8%，獨贏2.8）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/2/2/9/12）；9檔、負129磅、評分53，袁幸堯／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "歷勝",
         "market_prob": 11.5,
         "market_rank": 2,
         "place_prob": 35.9,
         "fundamental_rank": 6,
         "odds": 7.0,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.5%，獨贏7.0）；基本面參考排名第6；1次入三甲（4/13/8/5/2/10）；5檔、負118磅、評分42，何澤堯／呂健威",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "可靠大師",
         "market_prob": 10.1,
         "market_rank": 3,
         "place_prob": 32.0,
         "fundamental_rank": 2,
         "odds": 8.0,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.1%，獨贏8.0）；基本面參考排名第2；1次入三甲（11/3/4/7/11/12）；6檔、負135磅、評分59，黎應揚／大衛希斯",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "老鼠斑",
         "market_prob": 9.4,
         "market_rank": 4,
         "place_prob": 30.1,
         "fundamental_rank": 3,
         "odds": 8.6,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.4%，獨贏8.6）；基本面參考排名第3；2次入三甲（8/12/6/6/3/2）；3檔、負121磅、評分45，黃智弘／沈集成；爆冷訊號：基本面參考第3高過市場第4",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "星火燎原",
         "market_prob": 8.8,
         "market_rank": 5,
         "place_prob": 28.4,
         "fundamental_rank": 5,
         "odds": 9.2,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.8%，獨贏9.2）；基本面參考排名第5；近6仗未入三甲（9/8/9/13/11/11）；2檔、負132磅、評分56，巫顯東／徐雨石；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係4號靖哥哥（開盤至今+2.6pp）；下午至今最大郁動係12號歷勝（+0.73pp）。獨贏池HK$2,415,682，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "靖哥哥",
         "market_prob": 24.8,
         "market_rank": 1,
         "place_prob": 61.7,
         "fundamental_rank": 1,
         "odds": 3.3,
         "place_odds": 1.6,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.8%，獨贏3.3）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/2/2/9/12）；9檔、負129磅、評分53，袁幸堯／甘敏斯；落飛標籤退熱（T-30至今-5.31pp；初步版至今-4.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "歷勝",
         "market_prob": 12.8,
         "market_rank": 2,
         "place_prob": 38.4,
         "fundamental_rank": 6,
         "odds": 6.4,
         "place_odds": 2.7,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.8%，獨贏6.4）；基本面參考排名第6；1次入三甲（4/13/8/5/2/10）；5檔、負118磅、評分42，何澤堯／呂健威；落飛標籤輕微受注（T-30至今+1.33pp；初步版至今+1.3pp）",
         "risk": "超磅2磅至120磅（19:19公佈，賠率表仍列118磅）"
        },
        {
         "rank": 3,
         "horse_no": 11,
         "horse_name": "紅悅舍",
         "market_prob": 10.6,
         "market_rank": 3,
         "place_prob": 32.9,
         "fundamental_rank": 8,
         "odds": 7.7,
         "place_odds": 2.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.6%，獨贏7.7）；基本面參考排名第8；1次入三甲（3/8/11/4/9/6）；12檔、負119磅、評分43，楊明綸／韋達；落飛標籤中落飛（T-30至今+4.37pp；初步版至今+3.9pp）",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "可靠大師",
         "market_prob": 10.3,
         "market_rank": 4,
         "place_prob": 32.2,
         "fundamental_rank": 2,
         "odds": 7.9,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.3%，獨贏7.9）；基本面參考排名第2；1次入三甲（11/3/4/7/11/12）；6檔、負135磅、評分59，黎應揚／大衛希斯；落飛標籤無明顯變化（T-30至今-0.20pp；初步版至今+0.3pp）；爆冷訊號：基本面參考第2高過市場第4；位置概率32%唔低",
         "risk": "最近一仗跑第11，狀態要臨場再確認"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "星火燎原",
         "market_prob": 9.2,
         "market_rank": 5,
         "place_prob": 29.0,
         "fundamental_rank": 5,
         "odds": 8.9,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.2%，獨贏8.9）；基本面參考排名第5；近6仗未入三甲（9/8/9/13/11/11）；2檔、負132磅、評分56，巫顯東／徐雨石；落飛標籤無明顯變化（T-30至今+0.06pp；初步版至今+0.4pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 19:35，19:39發出）：市場頭5名單同初步版有變（三甲主力4號12號11號、冷門備選1號2號）。初步版至今最大升幅係11號紅悅舍（+3.9pp，標籤中落飛）；T-30至今最大郁動係4號靖哥哥（-5.31pp）。獨贏池HK$9,891,525；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R3：12號歷勝將負120磅（超磅2磅，19:19公佈，賠率表仍列118磅，news_adj=0）；無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-16T19:35+08:00",
       "issued_at": "2026-12-16T19:39:44+08:00"
      }
     ],
     "race_info": "信天翁讓賽 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 8,
      "winner_name": "老鼠斑",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍8號老鼠斑屬名單外（臨場排名第6、基本面參考第3、最終4.3倍），3+2覆蓋未中，但只差一名入名單（排名第6，落飛留意需強落飛先入組，佢臨場標籤無明顯變化）；亞軍4號靖哥哥（三甲主力首選）、季軍2號星火燎原（冷門備選）、殿軍1號可靠大師（冷門備選），頭4名有3匹入正式名單，冷門備選發揮位置覆蓋。基本面參考將冠軍排第3（臨場市場第6），排名訊號好過市場但概率略低，權重0只作參考。累計3場：三甲主力命中1場、3+2覆蓋1場（33%，基線60.9%/78.7%，樣本極細），未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 8號老鼠斑；2: 4號靖哥哥；3: 2號星火燎原；4: 1號可靠大師；5: 11號紅悅舍；6: 12號歷勝；7: 10號好力；8: 3號亞機拉；9: 7號幸福特約；10: 9號勇騎飛；11: 6號各絲各法；12: 5號奮鬥車王",
      "note": "冠軍8號老鼠斑（名單外、臨場第6、T-3獨贏9.2、最終4.3，獨贏派43.00）勝出；亞軍4號靖哥哥（三甲主力）、季軍2號星火燎原（冷門備選）、殿軍1號可靠大師（冷門備選）；top1未中（首選跑第2）。臨場版log loss 2.4209、Brier 0.9506；初步版log loss 2.3671（冠軍初步排第4）；基本面參考log loss 2.5053、冠軍排第3，基本面排名好過市場（第3對第6）但概率8.2%略低過市場8.9%，log loss略差。教訓：冠軍尾段大幅落飛（9.2→4.3）兼基本面排第3，T-3排名第6僅僅喺3+2之外；3場樣本只作記錄，未達改方向門檻（改權重要challenger樣本外贏T-3市場z≥2，基本面累計仍輸市場）。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；19:54更易事項R4-R6「--」，R3只有超磅通告）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（T-30參考）：11號紅悅舍（中落飛，T-30 +4.37pp）跑第5名；12號歷勝（輕微受注，T-30 +1.33pp）跑第6名；4號靖哥哥（退熱，T-30 -5.31pp）跑第2名；強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。尾段（臨場版19:35至最終賠率）：8號老鼠斑9.2→4.3（+9.97pp、中落飛）、1號可靠大師7.9→5.0（+5.86pp）；尾段中落飛以上組別[1, 4, 8]實際1勝對T-3預期0.440勝（n=3）。最終市場log loss 1.6687 好過臨場版 2.4209，尾段資金呢場跑贏T-3預期（單場，累計見cumulative）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R3有12號歷勝超磅至120磅（19:19公佈，臨場版已註明、調整0；賽果實際負120磅，跑第6名）及1號可靠大師將負135磅（超磅1磅，跑第4名）；無退出/後備/換騎師/裝備變更。無臨場更正觸發，更正規則呢場未受考驗。",
      "rank_prelim": 4,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.420941,
      "logloss_correction": null,
      "logloss_market": 2.420941,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 4,
         "horse_name": "靖哥哥",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 14.5
        },
        {
         "horse_no": 12,
         "horse_name": "歷勝",
         "rank": 2,
         "pos": 6,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "紅悅舍",
         "rank": 3,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "可靠大師",
         "rank": 4,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "星火燎原",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 34.5
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          2,
          4
         ],
         "names": [
          "星火燎原",
          "靖哥哥"
         ],
         "div": 71.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 49.0,
        "payout_total": 49.0,
        "net": -51.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 4,
     "start_time_hkt": "20:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "家樂寶駒",
         "market_prob": 23.1,
         "market_rank": 1,
         "place_prob": 58.3,
         "fundamental_rank": 2,
         "odds": 3.5,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.1%，獨贏3.5）；基本面參考排名第2；近6仗2勝、3次入三甲（2/6/1/1/8/4）；10檔、負130磅、評分52，麥文堅／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "先到先得",
         "market_prob": 11.6,
         "market_rank": 2,
         "place_prob": 34.7,
         "fundamental_rank": 5,
         "odds": 7.0,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.6%，獨贏7.0）；基本面參考排名第5；1次入三甲（3/6/10/9/7/12）；4檔、負122磅、評分44，艾兆禮／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "瑞祺威楓",
         "market_prob": 9.1,
         "market_rank": 3,
         "place_prob": 28.2,
         "fundamental_rank": 11,
         "odds": 8.9,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.1%，獨贏8.9）；基本面參考排名第11；2次入三甲（7/2/5/3/7/6）；8檔、負120磅、評分42，田泰安／姚本輝",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "竣誠駒",
         "market_prob": 8.6,
         "market_rank": 4,
         "place_prob": 26.9,
         "fundamental_rank": 1,
         "odds": 9.4,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.6%，獨贏9.4）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/4/2/9/2）；12檔、負130磅、評分52，袁幸堯／告東尼；爆冷訊號：基本面參考第1高過市場第4；開盤至今市場概率升+1.3pp",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "晉步贏",
         "market_prob": 8.5,
         "market_rank": 5,
         "place_prob": 26.6,
         "fundamental_rank": 7,
         "odds": 9.5,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.5%，獨贏9.5）；基本面參考排名第7；近6仗未入三甲（4/6/7/8/6/11）；1檔、負123磅、評分45，何澤堯／伍鵬志；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係9號領航天子（開盤至今+2.3pp）；下午至今最大郁動係7號八仟財陞（+0.98pp）。獨贏池HK$2,175,762，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "家樂寶駒",
         "market_prob": 19.7,
         "market_rank": 1,
         "place_prob": 52.3,
         "fundamental_rank": 2,
         "odds": 4.1,
         "place_odds": 2.0,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.7%，獨贏4.1）；基本面參考排名第2；近6仗2勝、3次入三甲（2/6/1/1/8/4）；10檔、負130磅、評分52，麥文堅／游達榮；落飛標籤退熱（T-30參考至今-3.59pp；初步版至今-3.4pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "先到先得",
         "market_prob": 15.6,
         "market_rank": 2,
         "place_prob": 43.9,
         "fundamental_rank": 5,
         "odds": 5.2,
         "place_odds": 2.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.6%，獨贏5.2）；基本面參考排名第5；1次入三甲（3/6/10/9/7/12）；4檔、負122磅、評分44，艾兆禮／蔡約翰；落飛標籤中落飛（T-30參考至今+3.90pp；初步版至今+4.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "瑞祺威楓",
         "market_prob": 9.7,
         "market_rank": 3,
         "place_prob": 29.8,
         "fundamental_rank": 11,
         "odds": 8.3,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.7%，獨贏8.3）；基本面參考排名第11；2次入三甲（7/2/5/3/7/6）；8檔、負120磅、評分42，田泰安／姚本輝；落飛標籤無明顯變化（T-30參考至今+0.68pp；初步版至今+0.6pp）",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 7,
         "horse_name": "八仟財陞",
         "market_prob": 9.1,
         "market_rank": 4,
         "place_prob": 28.0,
         "fundamental_rank": 8,
         "odds": 8.9,
         "place_odds": 4.1,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.1%，獨贏8.9）；基本面參考排名第8；近6仗未入三甲（9/9/11/14/12/12）；5檔、負128磅、評分50，奧爾民／賀賢；落飛標籤退熱（T-30參考至今-2.91pp；初步版至今+0.7pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "竣誠駒",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.0,
         "fundamental_rank": 1,
         "odds": 9.7,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.7）；基本面參考排名第1；近6仗2勝、4次入三甲（1/1/4/2/9/2）；12檔、負130磅、評分52，袁幸堯／告東尼；落飛標籤無明顯變化（T-30參考至今-0.07pp；初步版至今-0.3pp）；爆冷訊號：基本面參考第1高過市場第5",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 20:02，20:05發出）：市場頭5名單同初步版有變（三甲主力4號11號12號、冷門備選7號3號）。初步版至今最大升幅係11號先到先得（+4.0pp，標籤中落飛）；T-30參考至今最大郁動係11號先到先得（+3.90pp）。獨贏池HK$9,604,238；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R4「--」，無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-16T20:02+08:00",
       "issued_at": "2026-12-16T20:05:32+08:00"
      }
     ],
     "race_info": "知更鳥讓賽 1800米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 5,
      "winner_name": "捷駿",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍5號捷駿屬名單外（臨場排名第10、基本面參考第10、最終12倍），3+2覆蓋未中；亞軍4號家樂寶駒（三甲主力首選）、季軍10號晉步贏（臨場第6、名單外）、殿軍1號越駿聯歡（臨場第7、名單外），頭3名只有1匹入正式名單，冷門備選（7號第11、3號第7）呢場冇發揮覆蓋。市場同基本面都將冠軍排第10，屬3+2覆蓋率設計預期內約21.3%落空嘅樣本。累計4場：三甲主力命中1場、3+2覆蓋1場（25%，基線60.9%/78.7%，樣本極細），未達任何方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 5號捷駿；2: 4號家樂寶駒；3: 10號晉步贏；4: 1號越駿聯歡；5: 8號風起雲湧；6: 12號瑞祺威楓；7: 3號竣誠駒；8: 11號先到先得；9: 2號本領多好；10: 9號領航天子；11: 7號八仟財陞；12: 6號火流星",
      "note": "冠軍5號捷駿（名單外、臨場第10、T-3獨贏19、最終12.6，獨贏派126.50）勝出；亞軍4號家樂寶駒（三甲主力首選）、季軍10號晉步贏（名單外、臨場第6）、殿軍1號越駿聯歡（名單外）；top1未中（首選跑第2）。臨場版log loss 3.1567、Brier 1.0257；初步版log loss 3.2064（冠軍初步排第10）；基本面參考log loss 3.2458、冠軍排第10，呢場基本面同市場同樣冇捉到冠軍。教訓：冠軍尾段落飛（19→12）但T-3只排第10，連續兩場冠軍喺3+2之外（R3第6、R4第10）；4場樣本只作記錄，未達改方向門檻。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（racing.hkjc.com + bet.hkjc.com 程式核對全過；獨贏派彩÷10=12.65，馬會賠率顯示截尾為12，兩源同20:11最終賠率快照一致）先入帳。",
      "steam_note": "臨場落飛（T-30參考）：11號先到先得（中落飛，T-30 +3.90pp）跑第8名；8號風起雲湧（輕微受注，T-30 +0.98pp）跑第5名；4號家樂寶駒（退熱，T-30 -3.59pp）跑第2名；7號八仟財陞（退熱，T-30 -2.91pp）跑第11名；強落飛0匹、落飛留意無馬（賠率頁無逐匹投注額，強落飛未可核實）。尾段（臨場版20:02至最終賠率）：5號捷駿19→12（+2.55pp、中落飛）勝出、9號領航天子12→7.5（+4.15pp、中落飛）跑第10名；尾段中落飛以上組別[5, 9, 10]實際1勝對T-3預期0.191勝（n=3）。最終市場log loss 2.6870 好過臨場版 3.1567，尾段資金呢場整體跑贏T-3預期（單場，累計見cumulative）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R4無退出/後備/換騎師/裝備變更紀錄（20:21更易事項頁R5-R9「--」，R4開跑前檢查一致）；無臨場更正觸發，更正規則呢場未受考驗。",
      "rank_prelim": 10,
      "rank_live": 10,
      "rank_correction": null,
      "rank_market": 10,
      "logloss_live": 3.156699,
      "logloss_correction": null,
      "logloss_market": 3.156699,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 4,
         "horse_name": "家樂寶駒",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 18.5
        },
        {
         "horse_no": 11,
         "horse_name": "先到先得",
         "rank": 2,
         "pos": 8,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "瑞祺威楓",
         "rank": 3,
         "pos": 6,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 7,
         "horse_name": "八仟財陞",
         "rank": 4,
         "pos": 11,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "竣誠駒",
         "rank": 5,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 18.5,
        "payout_total": 18.5,
        "net": -81.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 5,
     "start_time_hkt": "20:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "天天更好",
         "market_prob": 25.4,
         "market_rank": 1,
         "place_prob": 62.2,
         "fundamental_rank": 2,
         "odds": 3.2,
         "place_odds": 1.6,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.4%，獨贏3.2）；基本面參考排名第2；近6仗1勝、2次入三甲（1/10/4/5/10/3）；6檔、負127磅、評分51，麥文堅／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "黃金大亨",
         "market_prob": 12.3,
         "market_rank": 2,
         "place_prob": 37.0,
         "fundamental_rank": 4,
         "odds": 6.6,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.3%，獨贏6.6）；基本面參考排名第4；近6仗未入三甲（6/7/5/6/9/11）；4檔、負132磅、評分56，杜苑欣／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "銳不可當",
         "market_prob": 9.0,
         "market_rank": 3,
         "place_prob": 28.4,
         "fundamental_rank": 5,
         "odds": 9.0,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.0%，獨贏9.0）；基本面參考排名第5；1次入三甲（8/2/6/6）；5檔、負130磅、評分54，黃智弘／沈集成",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "擅搏",
         "market_prob": 8.7,
         "market_rank": 4,
         "place_prob": 27.5,
         "fundamental_rank": 8,
         "odds": 9.3,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.7%，獨贏9.3）；基本面參考排名第8；1次入三甲（4/2/9/10/11/5）；10檔、負123磅、評分47，奧爾民／賀賢；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "日馳千里",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.8,
         "fundamental_rank": 1,
         "odds": 10.0,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "中",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第1；近6仗1勝、3次入三甲（10/1/2/4/9/2）；9檔、負135磅、評分59，袁幸堯／姚本輝；爆冷訊號：基本面參考第1高過市場第5；開盤至今市場概率升+1.4pp",
         "risk": "最近一仗跑第10，狀態要臨場再確認；12月15日獸醫檢查正式結果字句仍未公佈（仍列正選，唔估結果），臨場再核實"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係5號雙星報喜（開盤至今+1.9pp）；下午至今最大郁動係7號天天更好（+0.92pp）。獨贏池HK$1,719,133，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。並列提示：1號日馳千里同5號雙星報喜獨贏賠率同為10.0、市場概率並列，跨越冷門備選/落飛留意邊界，按較細馬號排前（1號入冷門備選，5號列第6）。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "天天更好",
         "market_prob": 25.4,
         "market_rank": 1,
         "place_prob": 62.5,
         "fundamental_rank": 2,
         "odds": 3.2,
         "place_odds": 1.0,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.4%，獨贏3.2）；基本面參考排名第2；近6仗1勝、2次入三甲（1/10/4/5/10/3）；6檔、負127磅、評分51，麥文堅／羅富全；落飛標籤退熱（T-30參考至今-2.53pp；初步版至今+0.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "銳不可當",
         "market_prob": 12.3,
         "market_rank": 2,
         "place_prob": 37.2,
         "fundamental_rank": 5,
         "odds": 6.6,
         "place_odds": 2.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.3%，獨贏6.6）；基本面參考排名第5；1次入三甲（8/2/6/6）；5檔、負130磅、評分54，黃智弘／沈集成；落飛標籤中落飛（T-30參考至今+2.32pp；初步版至今+3.3pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "黃金大亨",
         "market_prob": 12.2,
         "market_rank": 3,
         "place_prob": 36.8,
         "fundamental_rank": 4,
         "odds": 6.7,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.2%，獨贏6.7）；基本面參考排名第4；近6仗未入三甲（6/7/5/6/9/11）；4檔、負132磅、評分56，杜苑欣／甘敏斯；落飛標籤無明顯變化（T-30參考至今-0.72pp；初步版至今-0.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "擅搏",
         "market_prob": 8.9,
         "market_rank": 4,
         "place_prob": 28.3,
         "fundamental_rank": 8,
         "odds": 9.1,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.9%，獨贏9.1）；基本面參考排名第8；1次入三甲（4/2/9/10/11/5）；10檔、負123磅、評分47，奧爾民／賀賢；落飛標籤無明顯變化（T-30參考至今+0.22pp；初步版至今+0.2pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "日馳千里",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.8,
         "fundamental_rank": 1,
         "odds": 11.0,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第1；近6仗1勝、3次入三甲（10/1/2/4/9/2）；9檔、負135磅、評分59，袁幸堯／姚本輝；落飛標籤無明顯變化（T-30參考至今-0.71pp；初步版至今-0.7pp）；爆冷訊號：基本面參考第1高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 20:30，20:33發出）：市場頭5名單同初步版相同、次序有變（三甲主力7號3號2號、冷門備選11號1號）。初步版至今最大升幅係3號銳不可當（+3.3pp，標籤中落飛）；T-30參考至今最大郁動係7號天天更好（-2.53pp）。獨贏池HK$7,822,074；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R5「--」，無退出/後備/換騎師/裝備變更；1號日馳千里仍列正選（9檔、135磅、袁幸堯），12月15日獸醫檢查正式結果字句仍未見公佈，唔估結果，news_adj=0。並列註明：[(1, 4)]概率並列跨3+2邊界，引擎按較細馬號排前。",
       "data_as_of": "2026-12-16T20:30+08:00",
       "issued_at": "2026-12-16T20:33:25+08:00"
      }
     ],
     "race_info": "香港高爾夫球會百週年紀念盃（讓賽） 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "黃金大亨",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍2號黃金大亨屬三甲主力（臨場第3、基本面參考第4、最終6.1倍），3+2覆蓋命中；季軍平頭1號日馳千里屬冷門備選（臨場第5，同4號並列邊界按較細馬號入選，呢場發揮覆蓋）；亞軍5號雙星報喜（臨場第7、名單外）同另一平頭季軍8號心雄雄（臨場第9、名單外）入三甲。頭3名4匹入正式名單2匹（2號、1號）。首選7號天天更好（臨場第1）未入三甲，top1未中。累計5場：三甲主力命中2場、3+2覆蓋2場（40%，基線60.9%/78.7%，樣本極細），未達方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 2號黃金大亨；2: 5號雙星報喜；3: 1號日馳千里；3: 8號心雄雄",
      "note": "冠軍2號黃金大亨（三甲主力、臨場第3、T-3獨贏6.7、最終6.1，獨贏派61.00）勝出；亞軍5號雙星報喜（名單外、臨場第7）、季軍平頭1號日馳千里（冷門備選、臨場第5）同8號心雄雄（名單外、臨場第9）；首選7號天天更好未入三甲，top1未中。臨場版log loss 2.1076、Brier 0.8829；初步版log loss 2.0956（冠軍初步排第2）；基本面參考log loss 2.6560、冠軍排第4，呢場基本面（第4）同市場（第3）都將冠軍放喺前列。教訓：冷門備選邊界並列（1號同4號同概率，按較細馬號取1號）呢場啱啱覆蓋到平頭季軍，屬覆蓋率設計發揮，唔係揀馬眼光證明；框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過；獨贏派彩61.00÷10=6.1同冠軍封盤賠率相符）先入帳。第5至12名兩源截至20:53未列出，覆盤只用已公佈名次，唔估名次。",
      "steam_note": "臨場落飛（T-30參考）：3號銳不可當（中落飛，+2.32pp）未入三甲、8號心雄雄（中落飛，+1.79pp）平頭季軍、4號最佳選擇（輕微受注，+1.16pp）未入三甲、7號天天更好（退熱，-2.53pp）未入三甲（第5至12名未公佈，只知未入三甲）；強落飛0匹、落飛留意無馬。尾段（臨場版20:30至封盤20:49）：12號疾風財子20→7.9（+6.28pp、中落飛）未入三甲、6號勝於藍17→9.2（+4.10pp、中落飛）未入三甲、5號雙星報喜14→9.1（+3.17pp、中落飛）跑第2名、冠軍2號6.7→6.1（+1.25pp、輕微受注）；尾段中落飛以上組別[5, 6, 7, 12]實際0勝對T-3預期0.401勝（n=4）。最終市場log loss 2.0094 對臨場版 2.1076。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R5「--」，無退出/後備/換騎師/裝備變更；1號日馳千里12月15日獸醫檢查正式結果字句賽前仍未見公佈，佢照常出賽並平頭跑第3名，賽前唔估結果嘅處理正確；無臨場更正觸發。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.107644,
      "logloss_correction": null,
      "logloss_market": 2.107644,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 7,
         "horse_name": "天天更好",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "銳不可當",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "黃金大亨",
         "rank": 3,
         "pos": 1,
         "win_div": 61.0,
         "pla_div": 21.5
        },
        {
         "horse_no": 11,
         "horse_name": "擅搏",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "日馳千里",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 20.0
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          1,
          2
         ],
         "names": [
          "日馳千里",
          "黃金大亨"
         ],
         "div": 55.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 61.0,
        "payout_pla": 41.5,
        "payout_total": 102.5,
        "net": 2.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 6,
     "start_time_hkt": "21:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 10,
         "horse_name": "康昌之星",
         "market_prob": 23.9,
         "market_rank": 1,
         "place_prob": 60.5,
         "fundamental_rank": 3,
         "odds": 3.4,
         "place_odds": 1.4,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.9%，獨贏3.4）；基本面參考排名第3；2次入三甲（2/3/5/7/12/5）；1檔、負121磅、評分44，艾兆禮／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "大文豪",
         "market_prob": 14.8,
         "market_rank": 2,
         "place_prob": 43.2,
         "fundamental_rank": 7,
         "odds": 5.5,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.8%，獨贏5.5）；基本面參考排名第7；1次入三甲（4/5/3/8/9/9）；10檔、負128磅、評分51，黎應揚／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "龍文瑞安",
         "market_prob": 13.1,
         "market_rank": 3,
         "place_prob": 39.3,
         "fundamental_rank": 5,
         "odds": 6.2,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.1%，獨贏6.2）；基本面參考排名第5；1次入三甲（7/4/3/5/13/13）；3檔、負130磅、評分53，麥文堅／黎昭昇",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "紅海勁",
         "market_prob": 10.7,
         "market_rank": 4,
         "place_prob": 33.1,
         "fundamental_rank": 4,
         "odds": 7.6,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.7%，獨贏7.6）；基本面參考排名第4；1次入三甲（4/10/6/8/5/2）；2檔、負126磅、評分49，何澤堯／文家良；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "星願無限",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 26.0,
         "fundamental_rank": 1,
         "odds": 10.0,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第1；2次入三甲（6/3/3/6/4/5）；9檔、負135磅、評分58，杜苑欣／沈集成；爆冷訊號：基本面參考第1高過市場第5",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係10號康昌之星（開盤至今+3.6pp）；下午至今最大郁動係10號康昌之星（+1.37pp）。獨贏池HK$1,556,012，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 10,
         "horse_name": "康昌之星",
         "market_prob": 22.1,
         "market_rank": 1,
         "place_prob": 57.6,
         "fundamental_rank": 3,
         "odds": 3.7,
         "place_odds": 1.8,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.1%，獨贏3.7）；基本面參考排名第3；2次入三甲（2/3/5/7/12/5）；1檔、負121磅、評分44，艾兆禮／廖康銘；落飛標籤退熱（T-30參考至今-4.26pp；初步版至今-1.8pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "龍文瑞安",
         "market_prob": 18.1,
         "market_rank": 2,
         "place_prob": 50.5,
         "fundamental_rank": 5,
         "odds": 4.5,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.1%，獨贏4.5）；基本面參考排名第5；1次入三甲（7/4/3/5/13/13）；3檔、負130磅、評分53，麥文堅／黎昭昇；落飛標籤中落飛（T-30參考至今+4.76pp；初步版至今+5.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "大文豪",
         "market_prob": 13.0,
         "market_rank": 3,
         "place_prob": 39.0,
         "fundamental_rank": 7,
         "odds": 6.3,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.0%，獨贏6.3）；基本面參考排名第7；1次入三甲（4/5/3/8/9/9）；10檔、負128磅、評分51，黎應揚／姚本輝；落飛標籤無明顯變化（T-30參考至今-1.11pp；初步版至今-1.8pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "星願無限",
         "market_prob": 10.9,
         "market_rank": 4,
         "place_prob": 33.7,
         "fundamental_rank": 1,
         "odds": 7.5,
         "place_odds": 2.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.9%，獨贏7.5）；基本面參考排名第1；2次入三甲（6/3/3/6/4/5）；9檔、負135磅、評分58，杜苑欣／沈集成；落飛標籤中落飛（T-30參考至今+2.64pp；初步版至今+2.8pp）；爆冷訊號：基本面參考第1高過市場第4；位置概率34%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "紅海勁",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.6,
         "fundamental_rank": 4,
         "odds": 9.8,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.8）；基本面參考排名第4；1次入三甲（4/10/6/8/5/2）；2檔、負126磅、評分49，何澤堯／文家良；落飛標籤無明顯變化（T-30參考至今-1.62pp；初步版至今-2.4pp）；爆冷訊號：基本面參考第4高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 21:02，21:04發出）：市場頭5名單同初步版相同、次序有變（三甲主力10號5號6號、冷門備選1號8號）。初步版至今最大升幅係5號龍文瑞安（+5.0pp，標籤中落飛）；T-30參考至今最大郁動係5號龍文瑞安（+4.76pp）。獨贏池HK$9,707,862；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R6「--」，無退出/後備/換騎師/裝備變更，news_adj=0。",
       "data_as_of": "2026-12-16T21:02+08:00",
       "issued_at": "2026-12-16T21:04:33+08:00"
      }
     ],
     "race_info": "金絲燕讓賽 1650米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 9,
      "winner_name": "勁步速",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍9號勁步速屬名單外（臨場第6、基本面參考第8、最終7.3倍），3+2未覆蓋；亞軍1號星願無限屬冷門備選（臨場第4、基本面參考第1）入三甲，爆冷組別呢場發揮覆蓋；季軍3號爆笑（臨場第8）同殿軍4號佳登（臨場第10）屬名單外。頭3名入正式名單1匹（1號）。首選10號康昌之星（臨場第1）未入頭4，top1未中。累計6場：三甲主力命中2場、3+2覆蓋2場（33.3%，基線60.9%/78.7%，6場樣本極細），未達方向檢視門檻，無需改方向。9號臨場排第6但落飛標籤只係無明顯變化（強落飛要逐匹投注額核實、頁面無提供），按定義屬名單外，唔事後改入落飛留意。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 9號勁步速；2: 1號星願無限；3: 3號爆笑；4: 4號佳登",
      "note": "冠軍9號勁步速（名單外、臨場第6、T-3獨贏13.0、最終7.3，獨贏派73.50）勝出；亞軍1號星願無限（冷門備選、臨場第4）、季軍3號爆笑（名單外、臨場第8）、殿軍4號佳登（名單外、臨場第10）；首選10號康昌之星未入頭4，top1未中。臨場版log loss 2.7681、Brier 1.0040；初步版log loss 2.6057（冠軍初步排第6）；基本面參考log loss 2.5473、冠軍排第8，呢場基本面（第8）略好過市場（第6）但兩者都將冠軍放喺名單外。教訓：冠軍臨場第6、只差一位入3+2，尾段先大幅落飛（13.0→7.3）；決策點維持T-3，尾段資金只量度唔追改名單，框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；21:09-21:10更正檢查更易事項「--」、騎師逐匹一致）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過；獨贏派彩73.50÷10=7.35顯示7.3同冠軍封盤賠率相符；racing.hkjc.com頁面21:20仍標「預計派彩」，但派彩金額兩源兩次讀取全等、bet.hkjc.com頁面無預計字樣，門檻以程式核對為準並已披露）。第5至12名兩源截至21:20未列出，覆盤只用已公佈名次，唔估名次。工具同步披露：工具R6 live版6號大文豪reason文字誤寫「基本面參考排名第3」（正確第7，fundamental_rank欄位=7正確，ledger為準）；工具已發版本不覆寫，名單同概率不受影響。",
      "steam_note": "臨場落飛（T-30參考）：5號龍文瑞安（中落飛，+4.76pp）未入頭4、1號星願無限（中落飛，+2.64pp）跑第2名、10號康昌之星（退熱，-4.26pp）未入頭4、4號佳登同11號君至酷（輕微受注）中4號跑第4名；強落飛0匹、落飛留意無馬。尾段（臨場版21:02至封盤21:11）：冠軍9號13.0→7.3（+4.86pp、中落飛）、10號3.7→3.1（+4.18pp、中落飛）未入頭4、6號6.3→4.9（+3.65pp、中落飛）未入頭4、7號41→23（+1.55pp、中落飛）未入頭4；5號尾段大幅退熱4.5→8.2（-8.22pp）未入頭4。尾段中落飛以上組別[6, 7, 9, 10]實際1勝對T-3預期0.433勝（n=4）。最終市場log loss 2.1944 對臨場版 2.7681，尾段資金呢場有資訊但單場唔構成改決策點證據。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R6「--」，無退出/後備/換騎師/裝備變更；無臨場更正觸發。同日跑道偏差：R6頭3名檔位5/9/8，連同R1-R5頭3名檔位（R1 10/2/12、R2 9/8/4、R3 3/9/2、R4 11/10/1、R5 4/11/9/7）6場樣本仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 6,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.768103,
      "logloss_correction": null,
      "logloss_market": 2.768103,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 10,
         "horse_name": "康昌之星",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "龍文瑞安",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "大文豪",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "星願無限",
         "rank": 4,
         "pos": 2,
         "win_div": null,
         "pla_div": 26.0
        },
        {
         "horse_no": 8,
         "horse_name": "紅海勁",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 26.0,
        "payout_total": 26.0,
        "net": -74.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 7,
     "start_time_hkt": "21:45",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "飛躍成就",
         "market_prob": 19.9,
         "market_rank": 1,
         "place_prob": 53.0,
         "fundamental_rank": 2,
         "odds": 4.1,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.9%，獨贏4.1）；基本面參考排名第2；近6仗1勝、5次入三甲（1/11/2/2/3/2）；2檔、負125磅、評分49，麥文堅／賀賢",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "閃電奇駿",
         "market_prob": 16.0,
         "market_rank": 2,
         "place_prob": 45.2,
         "fundamental_rank": 1,
         "odds": 5.1,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.0%，獨贏5.1）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/1/3/7/6）；4檔、負135磅、評分59，袁幸堯／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "天福",
         "market_prob": 14.5,
         "market_rank": 3,
         "place_prob": 42.0,
         "fundamental_rank": 9,
         "odds": 5.6,
         "place_odds": 2.4,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（14.5%，獨贏5.6）；基本面參考排名第9；1次入三甲（6/2/12/5/4/11）；9檔、負128磅、評分52，紀仁安／姚本輝",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "合夥飛馳",
         "market_prob": 8.2,
         "market_rank": 4,
         "place_prob": 25.9,
         "fundamental_rank": 5,
         "odds": 9.9,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.2%，獨贏9.9）；基本面參考排名第5；近6仗1勝、1次入三甲（1/6/4/4/10/5）；7檔、負134磅、評分58，何澤堯／呂健威；爆冷訊號：開盤至今市場概率升+1.5pp",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "沐風凜凜",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.7,
         "fundamental_rank": 11,
         "odds": 10.0,
         "place_odds": 3.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第11；近1仗未入三甲（6）；8檔、負128磅、評分52，梁家俊／丁冠豪；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係1號閃電奇駿（開盤至今+3.1pp）；下午至今最大郁動係7號天福（+0.89pp）。獨贏池HK$1,258,978，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。並列提示：5號沐風凜凜同6號盈智多寶獨贏賠率同為10.0、市場概率並列，跨越冷門備選/落飛留意邊界，按較細馬號排前（5號入冷門備選，6號列第6）。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "飛躍成就",
         "market_prob": 19.8,
         "market_rank": 1,
         "place_prob": 53.3,
         "fundamental_rank": 2,
         "odds": 4.1,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.8%，獨贏4.1）；基本面參考排名第2；近6仗1勝、5次入三甲（1/11/2/2/3/2）；2檔、負125磅、評分49，麥文堅／賀賢；落飛標籤無明顯變化（T-30參考至今-1.67pp；初步版至今-0.1pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "閃電奇駿",
         "market_prob": 18.5,
         "market_rank": 2,
         "place_prob": 50.8,
         "fundamental_rank": 1,
         "odds": 4.4,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.5%，獨贏4.4）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/1/3/7/6）；4檔、負135磅、評分59，袁幸堯／甘敏斯；落飛標籤無明顯變化（T-30參考至今-0.52pp；初步版至今+2.5pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "天福",
         "market_prob": 15.3,
         "market_rank": 3,
         "place_prob": 44.2,
         "fundamental_rank": 9,
         "odds": 5.3,
         "place_odds": 3.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.3%，獨贏5.3）；基本面參考排名第9；1次入三甲（6/2/12/5/4/11）；9檔、負128磅、評分52，紀仁安／姚本輝；落飛標籤輕微受注（T-30參考至今+1.49pp；初步版至今+0.8pp）",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "合夥飛馳",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 25.9,
         "fundamental_rank": 5,
         "odds": 10.0,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第5；近6仗1勝、1次入三甲（1/6/4/4/10/5）；7檔、負134磅、評分58，何澤堯／呂健威；落飛標籤無明顯變化（T-30參考至今-0.04pp；初步版至今-0.1pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "沐風凜凜",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.7,
         "fundamental_rank": 11,
         "odds": 11.0,
         "place_odds": 3.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第11；近1仗未入三甲（6）；8檔、負128磅、評分52，梁家俊／丁冠豪；落飛標籤無明顯變化（T-30參考至今-0.78pp；初步版至今-0.8pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 21:36，21:38發出）：市場頭5同初步版一致（三甲主力11號1號7號、冷門備選2號5號）。初步版至今最大升幅係1號閃電奇駿（+2.5pp，標籤中落飛）；T-30參考至今最大郁動係11號飛躍成就（-1.67pp）。獨贏池HK$10,262,005；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R7「--」，無退出/後備/換騎師/裝備變更，news_adj=0。並列註明：[(5, 6)]概率並列跨3+2邊界，引擎按較細馬號排前。",
       "data_as_of": "2026-12-16T21:36+08:00",
       "issued_at": "2026-12-16T21:38:31+08:00"
      }
     ],
     "race_info": "信天翁讓賽 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 7,
      "winner_name": "天福",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍7號天福屬三甲主力（臨場第3、基本面參考第9、最終7.3倍），3+2覆蓋；亞軍1號閃電奇駿屬三甲主力（臨場第2、基本面參考第1）、季軍2號合夥飛馳屬冷門備選（臨場第4），頭3名全部入正式名單（3匹）；殿軍10號銳目（臨場第7）屬名單外。首選11號飛躍成就（臨場第1）未入頭4，top1未中。累計7場：三甲主力命中3場、3+2覆蓋3場（42.9%，基線60.9%/78.7%，7場樣本極細），未達方向檢視門檻，無需改方向。5號沐風凜凜同6號盈智多寶臨場同為11.0倍並列第5/6跨3+2邊界（引擎按較細馬號5號入冷門備選），兩匹均未入頭4，邊界並列呢場無影響命中判定。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 7號天福；2: 1號閃電奇駿；3: 2號合夥飛馳；4: 10號銳目",
      "note": "冠軍7號天福（三甲主力、臨場第3、T-3獨贏5.3、最終7.3，獨贏派73.00）勝出；亞軍1號閃電奇駿（三甲主力、臨場第2）、季軍2號合夥飛馳（冷門備選、臨場第4）、殿軍10號銳目（名單外、臨場第7）；首選11號飛躍成就未入頭4，top1未中。臨場版log loss 1.8762、Brier 0.8182，好過初步版 1.9284（冠軍初步排第3）同最終市場 2.1949；基本面參考log loss 2.7948、冠軍排第9，呢場基本面明顯輸市場。教訓：冠軍係臨場唯一輕微受注馬（T-30至今+1.49pp），尾段反而退熱（5.3→7.3）仍勝出；尾段資金集中去1號（4.4→2.5）只跑亞軍，T-3決策點呢場好過追尾段，框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；21:44-21:45更正檢查更易事項「--」、騎師逐匹一致）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過；獨贏派彩73.00÷10=7.3同冠軍封盤賠率相符；racing.hkjc.com頁面21:53-54仍標「預計派彩」，但派彩金額兩源多次讀取全等、bet.hkjc.com頁面無預計字樣，門檻以程式核對為準並已披露）。bet.hkjc.com賽果頁21:53先出派彩、21:55名次表先顯示，覆盤等齊兩源先入帳。第5至12名兩源截至21:55未列出，覆盤只用已公佈名次，唔估名次。",
      "steam_note": "臨場落飛（T-30參考）：7號天福（輕微受注，+1.49pp）勝出，係全場唯一輕微受注以上馬匹；11號飛躍成就（退熱，-1.67pp）未入頭4；強落飛0匹、落飛留意無馬。尾段（臨場版21:36至封盤21:53）：1號閃電奇駿4.4→2.5（+14.07pp、中落飛）跑亞軍、10號銳目14.0→8.8（+3.44pp、中落飛）跑第4名、9號寶成智好16→13（+1.18pp、輕微受注）未入頭4；冠軍7號尾段退熱5.3→7.3（-4.18pp）、2號合夥飛馳10→16（-3.04pp）跑季軍、11號4.1→4.7（-2.50pp）未入頭4。尾段中落飛以上組別[1, 10]實際0勝對T-3預期0.242勝（n=2），亞軍同殿軍入圍但無勝出。最終市場log loss 2.1949 對臨場版 1.8762，尾段資金呢場無資訊增益。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）：更易事項R7「--」，無退出/後備/換騎師/裝備變更；無臨場更正觸發。同日跑道偏差：R7頭3名檔位9/4/7，連同R1-R6頭3名檔位（R1 10/2/12、R2 9/8/4、R3 3/9/2、R4 11/10/1、R5 4/11/9·7、R6 5/9/8）7場樣本檔位分佈分散，仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 3,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 1.876187,
      "logloss_correction": null,
      "logloss_market": 1.876187,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 11,
         "horse_name": "飛躍成就",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "閃電奇駿",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 12.5
        },
        {
         "horse_no": 7,
         "horse_name": "天福",
         "rank": 3,
         "pos": 1,
         "win_div": 73.0,
         "pla_div": 24.0
        },
        {
         "horse_no": 2,
         "horse_name": "合夥飛馳",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 38.5
        },
        {
         "horse_no": 5,
         "horse_name": "沐風凜凜",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          1,
          7
         ],
         "names": [
          "閃電奇駿",
          "天福"
         ],
         "div": 97.5
        },
        {
         "type": "QPL",
         "horses": [
          1,
          7
         ],
         "names": [
          "閃電奇駿",
          "天福"
         ],
         "div": 41.0
        },
        {
         "type": "QPL",
         "horses": [
          2,
          7
         ],
         "names": [
          "合夥飛馳",
          "天福"
         ],
         "div": 179.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          2
         ],
         "names": [
          "閃電奇駿",
          "合夥飛馳"
         ],
         "div": 79.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 73.0,
        "payout_pla": 75.0,
        "payout_total": 148.0,
        "net": 48.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 8,
     "start_time_hkt": "22:15",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "開心老闆",
         "market_prob": 18.5,
         "market_rank": 1,
         "place_prob": 49.8,
         "fundamental_rank": 1,
         "odds": 4.4,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.5%，獨贏4.4）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/6/9/1/2）；9檔、負129磅、評分73，霍宏聲／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "競駿飛翔",
         "market_prob": 12.9,
         "market_rank": 2,
         "place_prob": 37.8,
         "fundamental_rank": 11,
         "odds": 6.3,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.9%，獨贏6.3）；基本面參考排名第11；1次入三甲（4/14/3/4/12/11）；1檔、負118磅、評分62，奧璇璧／黎昭昇",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "天時威威",
         "market_prob": 12.2,
         "market_rank": 3,
         "place_prob": 35.9,
         "fundamental_rank": 5,
         "odds": 6.7,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.2%，獨贏6.7）；基本面參考排名第5；1次入三甲（3/13/7）；2檔、負124磅、評分68，奧爾民／徐雨石",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "志滿同行",
         "market_prob": 11.5,
         "market_rank": 4,
         "place_prob": 34.2,
         "fundamental_rank": 3,
         "odds": 7.1,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.5%，獨贏7.1）；基本面參考排名第3；2次入三甲（7/8/3/3/7/5）；8檔、負128磅、評分72，麥文堅／文家良；爆冷訊號：基本面參考第3高過市場第4",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "相映紅",
         "market_prob": 9.8,
         "market_rank": 5,
         "place_prob": 29.9,
         "fundamental_rank": 6,
         "odds": 8.3,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.8%，獨贏8.3）；基本面參考排名第6；近6仗未入三甲（8/6/10/10/9/8）；4檔、負123磅、評分67，黎應揚／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係5號天時威威（開盤至今+2.7pp）；下午至今最大郁動係6號相映紅（+0.74pp）。獨贏池HK$903,332，彩池未過百萬（細池），郁動只作輕微參考；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "開心老闆",
         "market_prob": 21.4,
         "market_rank": 1,
         "place_prob": 55.6,
         "fundamental_rank": 1,
         "odds": 3.8,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.4%，獨贏3.8）；基本面參考排名第1；近6仗2勝、3次入三甲（1/4/6/9/1/2）；9檔、負129磅、評分73，霍宏聲／游達榮；落飛標籤無明顯變化（T-30參考至今+0.01pp；初步版至今+2.9pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "志滿同行",
         "market_prob": 12.3,
         "market_rank": 2,
         "place_prob": 36.7,
         "fundamental_rank": 3,
         "odds": 6.6,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.3%，獨贏6.6）；基本面參考排名第3；2次入三甲（7/8/3/3/7/5）；8檔、負128磅、評分72，麥文堅／文家良；落飛標籤無明顯變化（T-30參考至今+0.19pp；初步版至今+0.9pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "天時威威",
         "market_prob": 11.2,
         "market_rank": 3,
         "place_prob": 33.7,
         "fundamental_rank": 5,
         "odds": 7.3,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.2%，獨贏7.3）；基本面參考排名第5；1次入三甲（3/13/7）；2檔、負124磅、評分68，奧爾民／徐雨石；落飛標籤無明顯變化（T-30參考至今-1.56pp；初步版至今-1.0pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "健康波",
         "market_prob": 11.2,
         "market_rank": 4,
         "place_prob": 33.7,
         "fundamental_rank": 10,
         "odds": 7.3,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.2%，獨贏7.3）；基本面參考排名第10；近2仗未入三甲（7/12）；6檔、負119磅、評分63，蔡明紹／巫偉傑；落飛標籤中落飛（T-30參考至今+4.37pp；初步版至今+3.7pp）；爆冷訊號：位置概率34%唔低",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "競駿飛翔",
         "market_prob": 10.9,
         "market_rank": 5,
         "place_prob": 33.0,
         "fundamental_rank": 11,
         "odds": 7.5,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.9%，獨贏7.5）；基本面參考排名第11；1次入三甲（4/14/3/4/12/11）；1檔、負118磅、評分62，奧璇璧／黎昭昇；落飛標籤無明顯變化（T-30參考至今-0.77pp；初步版至今-2.1pp）；爆冷訊號：位置概率33%唔低",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 22:09，22:12發出）：市場頭5名單同初步版有變（三甲主力2號3號5號、冷門備選10號11號）。初步版至今最大升幅係10號健康波（+3.7pp，標籤中落飛）；T-30參考至今最大郁動係10號健康波（+4.37pp）。獨贏池HK$10,893,277；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R8：9號長勝猛將負114磅（21:56，初步版基線120磅；市場已反映，news_adj=0）；無退出/後備/換騎師/裝備變更。並列註明：5號天時威威同10號健康波獨贏同為7.3、市場概率並列（11.2%），跨三甲主力/冷門備選邊界，引擎按較細馬號排5號第3、10號第4。",
       "data_as_of": "2026-12-16T22:09+08:00",
       "issued_at": "2026-12-16T22:12:25+08:00"
      }
     ],
     "race_info": "夜鷹讓賽 1650米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 6,
      "winner_name": "相映紅",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍6號相映紅屬名單外（臨場第6、基本面參考第6、封盤7.0倍），3+2未覆蓋；亞軍2號開心老闆屬三甲主力（臨場第1）、季軍10號健康波屬冷門備選（臨場第4）、殿軍3號志滿同行屬三甲主力（臨場第2）、第5名5號天時威威屬三甲主力（臨場第3）——正式名單包辦第2至5名，唯獨冠軍係緊貼名單嘅第6名。落飛留意無馬（6號臨場標籤無明顯變化，未達強落飛門檻兼無逐匹投注額核實）。累計8場：三甲主力命中3場、3+2覆蓋3場（37.5%，基線60.9%/78.7%，8場樣本極細），未達方向檢視門檻，無需改方向。3號同11號臨場同為7.3/7.5倍接近3+2邊界，冠軍6號（11.0倍）不在邊界並列之列。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 6號相映紅；2: 2號開心老闆；3: 10號健康波；4: 3號志滿同行；5: 5號天時威威；6: 1號穿甲金鷹；7: 11號競駿飛翔；8: 4號膨才；9: 12號勝本善；10: 8號智勇名駒；11: 9號長勝猛將；12: 7號傲雪神駒",
      "note": "冠軍6號相映紅（名單外、臨場第6、T-3獨贏11.0、封盤7.0，獨贏派70.50）勝出；亞軍2號開心老闆（三甲主力、臨場第1）、季軍10號健康波（冷門備選、臨場第4）、殿軍3號志滿同行（三甲主力、臨場第2）、第5名5號天時威威（三甲主力、臨場第3）；首選2號跑亞軍，top1未中。臨場版log loss 2.6037、Brier 0.9685，差過初步版 2.3211（冠軍初步排第5）同最終市場 2.1594；基本面參考log loss 2.6958、冠軍排第6。教訓：冠軍尾段大幅落飛（11.0→7.0，+4.14pp）係尾段最熱馬之一，T-3決策點呢場輸畀尾段資金；但單場唔改決策點，框架維持v1.2，尾段組別累計繼續量度。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更易事項22:16讀取只有9號負磅）。賽果經雙源核實門檻（bet.hkjc.com 22:26公佈 + racing.hkjc.com 22:23/22:25/22:27/22:29 程式核對全過；獨贏派彩70.50÷10=7.05顯示7.0同冠軍封盤賠率相符）。披露：賠率頁22:15更新（22:16讀取）係封盤前快照（6號12.0倍），已由22:25更新覆核為封盤7.0倍；racing.hkjc.com 22:23首讀報告練馬師/負磅/檔位欄抄錄有誤，22:29逐格重讀同bet.hkjc.com及基線全等，先入帳。",
      "steam_note": "臨場落飛（T-30參考）：6號相映紅標籤無明顯變化（-1.08pp），未達強落飛門檻（無逐匹投注額，彩池份額未可核實），落飛留意無馬，冠軍以名單外身份勝出。尾段（臨場版22:09至封盤22:25）：6號11.0→7.0（+4.14pp、中落飛）勝出、2號3.8→2.5（+10.89pp、中落飛）跑亞軍、10號7.3→8.3（-1.42pp）跑季軍、3號6.6→11（-4.99pp）跑殿軍、5號7.3→9.2（-2.37pp）跑第5。尾段中落飛以上組別[2, 6]實際1勝對T-3預期0.288勝（n=2）。最終市場log loss 2.1594 對臨場版 2.6037，尾段資金呢場有資訊增益（同R7相反）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "更易事項R8：9號長勝猛將負114磅（21:56；初步版基線120磅），已於臨場版披露、news_adj=0；9號封盤75倍跑第11，負磅變化無影響名單。無退出/後備/換騎師/裝備變更，無臨場更正觸發。同日跑道偏差：R8頭3名檔位4/9/6，8場樣本檔位分佈分散，仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 5,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.603731,
      "logloss_correction": null,
      "logloss_market": 2.603731,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "開心老闆",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 12.0
        },
        {
         "horse_no": 3,
         "horse_name": "志滿同行",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "天時威威",
         "rank": 3,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 10,
         "horse_name": "健康波",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 26.0
        },
        {
         "horse_no": 11,
         "horse_name": "競駿飛翔",
         "rank": 5,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          2,
          10
         ],
         "names": [
          "開心老闆",
          "健康波"
         ],
         "div": 45.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 38.0,
        "payout_total": 38.0,
        "net": -62.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 9,
     "start_time_hkt": "22:50",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "飛馬座",
         "market_prob": 27.3,
         "market_rank": 1,
         "place_prob": 66.0,
         "fundamental_rank": 7,
         "odds": 3.0,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.3%，獨贏3.0）；基本面參考排名第7；2次入三甲（2/7/6/4/2/7）；2檔、負123磅、評分64，紀仁安／徐雨石",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "福進",
         "market_prob": 12.6,
         "market_rank": 2,
         "place_prob": 38.6,
         "fundamental_rank": 2,
         "odds": 6.5,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.6%，獨贏6.5）；基本面參考排名第2；近6仗3勝、4次入三甲（8/3/1/1/1/6）；9檔、負125磅、評分66，黃智弘／方嘉柏",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "佐治傳奇",
         "market_prob": 12.6,
         "market_rank": 3,
         "place_prob": 38.6,
         "fundamental_rank": 1,
         "odds": 6.5,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.6%，獨贏6.5）；基本面參考排名第1；近6仗2勝、6次入三甲（1/3/2/1/2/3）；5檔、負122磅、評分63，鍾易禮／告東尼",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "紅逸舍",
         "market_prob": 10.4,
         "market_rank": 4,
         "place_prob": 32.8,
         "fundamental_rank": 4,
         "odds": 7.9,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.4%，獨贏7.9）；基本面參考排名第4；近6仗1勝、3次入三甲（1/2/2/13/11/8）；8檔、負130磅、評分71，蔡明紹／韋達；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "江江彩彩",
         "market_prob": 8.6,
         "market_rank": 5,
         "place_prob": 27.9,
         "fundamental_rank": 8,
         "odds": 9.5,
         "place_odds": 2.9,
         "steam_label": "輕微郁動（細池）",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.6%，獨贏9.5）；基本面參考排名第8；近3仗未入三甲（7/4/8）；12檔、負124磅、評分65，艾道拿／甘敏斯；爆冷訊號：開盤至今市場概率升+1.8pp",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "開盤→今朝→午間→下午→初步版：全日最大升幅係7號飛馬座（開盤至今+4.7pp）；下午至今最大郁動係5號江江彩彩（+1.23pp）。獨贏池HK$858,673，彩池未過百萬（細池），郁動只作輕微參考；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-16T16:31+08:00",
       "issued_at": "2026-12-16T16:39:44+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "飛馬座",
         "market_prob": 24.7,
         "market_rank": 1,
         "place_prob": 62.3,
         "fundamental_rank": 7,
         "odds": 3.3,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.7%，獨贏3.3）；基本面參考排名第7；2次入三甲（2/7/6/4/2/7）；2檔、負123磅、評分64，紀仁安／徐雨石；落飛標籤無明顯變化（22:26參考至今+0.09pp；初步版至今-2.6pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "紅逸舍",
         "market_prob": 14.8,
         "market_rank": 2,
         "place_prob": 43.8,
         "fundamental_rank": 4,
         "odds": 5.5,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.8%，獨贏5.5）；基本面參考排名第4；近6仗1勝、3次入三甲（1/2/2/13/11/8）；8檔、負130磅、評分71，蔡明紹／韋達；落飛標籤無明顯變化（22:26參考至今-1.75pp；初步版至今+4.4pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "福進",
         "market_prob": 14.6,
         "market_rank": 3,
         "place_prob": 43.2,
         "fundamental_rank": 2,
         "odds": 5.6,
         "place_odds": 2.5,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（14.6%，獨贏5.6）；基本面參考排名第2；近6仗3勝、4次入三甲（8/3/1/1/1/6）；9檔、負125磅、評分66，黃智弘／方嘉柏；落飛標籤退熱（22:26參考至今-2.02pp；初步版至今+1.9pp）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "佐治傳奇",
         "market_prob": 12.2,
         "market_rank": 4,
         "place_prob": 37.4,
         "fundamental_rank": 1,
         "odds": 6.7,
         "place_odds": 2.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.2%，獨贏6.7）；基本面參考排名第1；近6仗2勝、6次入三甲（1/3/2/1/2/3）；5檔、負122磅、評分63，鍾易禮／告東尼；落飛標籤輕微受注（22:26參考至今+1.48pp；初步版至今-0.5pp）；爆冷訊號：基本面參考第1高過市場第4；位置概率37%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "江江彩彩",
         "market_prob": 6.8,
         "market_rank": 5,
         "place_prob": 22.4,
         "fundamental_rank": 8,
         "odds": 12.0,
         "place_odds": 3.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.8%，獨贏12）；基本面參考排名第8；近3仗未入三甲（7/4/8）；12檔、負124磅、評分65，艾道拿／甘敏斯；落飛標籤無明顯變化（22:26參考至今-0.59pp；初步版至今-1.8pp）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "12檔偏外，跑馬地C賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至16/12/2026 22:44，22:46發出）：市場頭5名單同初步版相同、次序有變（三甲主力7號1號2號、冷門備選8號5號）。初步版至今最大升幅係1號紅逸舍（+4.4pp，標籤中落飛）；22:26參考至今最大郁動係2號福進（-2.02pp）。獨贏池HK$13,361,322；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2pp）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項R9「--」，無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-16T22:44+08:00",
       "issued_at": "2026-12-16T22:46:57+08:00"
      }
     ],
     "race_info": "海鵰讓賽 1000米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "福進",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍2號福進屬三甲主力（臨場第3、基本面參考第2、封盤5.1倍），3+2覆蓋；亞軍8號佐治傳奇屬冷門備選（臨場第4）、季軍1號紅逸舍屬三甲主力（臨場第2）、第5名5號江江彩彩屬冷門備選（臨場第5）——頭3名全入正式名單，名單包辦第1、2、3、5名。首選7號飛馬座跑第9，top1未中。落飛留意無馬（冠軍臨場標籤退熱）。累計9場：三甲主力命中4場、3+2覆蓋4場（44.4%，基線60.9%/78.7%，9場樣本極細），未達方向檢視門檻，無需改方向。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 2號福進；2: 8號佐治傳奇；3: 1號紅逸舍；4: 9號賢知友您；5: 5號江江彩彩；6: 3號駿馬之曲；7: 12號叻叻豬；8: 4號領航君子；9: 7號飛馬座；10: 6號滬上金尊；11: 10號活力禾道；12: 11號赤海",
      "note": "冠軍2號福進（三甲主力、臨場第3、T-3獨贏5.6、封盤5.1，獨贏派51.50）勝出；亞軍8號佐治傳奇（冷門備選、臨場第4）、季軍1號紅逸舍（三甲主力、臨場第2）、殿軍9號賢知友您（名單外、臨場第8）、第5名5號江江彩彩（冷門備選、臨場第5）；首選7號飛馬座跑第9，top1未中。臨場版log loss 1.9271、Brier 0.8451，好過初步版 2.0697（冠軍初步排第2）、差過最終市場 1.8312；基本面參考log loss 1.9544、冠軍排第2。教訓：名單覆蓋同頭3名包辦係9場最好一場，但首選大熱跑第9提醒top1同名單覆蓋係兩回事；框架維持v1.2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更易事項22:49讀取R9「--」；尾段快照22:48頭5名單集合不變）。賽果經雙源核實門檻（bet.hkjc.com 23:01公佈 + racing.hkjc.com 23:01完整1-12名，程式核對全過；獨贏派彩51.50÷10=5.15顯示5.1同冠軍封盤賠率相符；A負磅為排位負磅、B為實際負磅，減見習減磅後一致）。",
      "steam_note": "臨場落飛（22:26參考）：2號福進標籤退熱（-2.02pp）、8號佐治傳奇標籤輕微受注（+1.48pp），均未達強落飛門檻（無逐匹投注額，彩池份額未可核實），落飛留意無馬。尾段（臨場版22:44至封盤）：8號6.7→3.7（+9.92pp、中落飛）跑亞軍、3號14→6.3（+7.15pp、中落飛）跑第6、2號5.6→5.1（+1.47pp）勝出、1號5.5→10（-6.65pp、退熱）跑季軍、7號3.3→4.9（-8.03pp）跑第9。尾段中落飛以上組別[3, 5, 8]實際0勝對T-3預期0.248勝（n=3）。最終市場log loss 1.8312 對臨場版 1.9271，尾段資金呢場無資訊增益（最熱嘅8號只跑亞軍、3號跑第6）。臨場版按更正規則不變係正確處理（無已核實退出/換騎師）。",
      "news_note": "更易事項R9「--」（22:49讀取），無退出/後備/換騎師/裝備變更，無臨場更正觸發；news_adj=0。同日跑道偏差：R9頭3名檔位9/5/8，9場樣本檔位分佈分散，仍不足以判斷偏差，唔作調整。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 1.927139,
      "logloss_correction": null,
      "logloss_market": 1.927139,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 7,
         "horse_name": "飛馬座",
         "rank": 1,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "紅逸舍",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 28.5
        },
        {
         "horse_no": 2,
         "horse_name": "福進",
         "rank": 3,
         "pos": 1,
         "win_div": 51.5,
         "pla_div": 19.5
        },
        {
         "horse_no": 8,
         "horse_name": "佐治傳奇",
         "rank": 4,
         "pos": 2,
         "win_div": null,
         "pla_div": 15.5
        },
        {
         "horse_no": 5,
         "horse_name": "江江彩彩",
         "rank": 5,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          2,
          8
         ],
         "names": [
          "福進",
          "佐治傳奇"
         ],
         "div": 103.5
        },
        {
         "type": "QPL",
         "horses": [
          2,
          8
         ],
         "names": [
          "福進",
          "佐治傳奇"
         ],
         "div": 42.5
        },
        {
         "type": "QPL",
         "horses": [
          1,
          2
         ],
         "names": [
          "紅逸舍",
          "福進"
         ],
         "div": 84.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          8
         ],
         "names": [
          "紅逸舍",
          "佐治傳奇"
         ],
         "div": 72.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 51.5,
        "payout_pla": 63.5,
        "payout_total": 115.0,
        "net": 15.0
       },
       "combo_data_missing": false
      }
     }
    }
   ],
   "summary": "2026-12-16 跑馬地夜賽全日總結（框架 v1.2 市場主導 3+2，紙上試行第一晚，9場全覆盤，賽果逐場雙源核實門檻通過）：冠軍組別分佈——三甲主力4場（R1 12號幸運同行第2、R5 2號黃金大亨第3、R7 7號天福第3、R9 2號福進第3）、冷門備選0場、落飛留意0場、名單外5場（R2第8、R3第6、R4第10、R6第6、R8第6）；首選（市場頭名）0/9命中。對照試行前定好嘅正常波動範圍：三甲主力4/9（44.4%）喺3–8場範圍內；3+2覆蓋4/9（44.4%，基線78.7%）低過預設5–9場範圍，屬約2.6%機會嘅尾部波動，照實披露，唔搬龍門；名單外5場入面3場冠軍係緊貼名單嘅第6名（R3、R6、R8），3匹都係尾段落飛馬。平均準確度（log loss，越低越準）：臨場版（T-3市場）2.4137、初步版2.3543、基本面參考（T=4）2.7101、最終市場（封盤）2.1603；Brier：臨場版0.9264、基本面0.9897。臨場版好過初步版3場（R4、R7、R9），差過6場，9場樣本屬噪音範圍。落飛量度：全日強落飛0匹（賠率頁無逐匹投注額，彩池份額門檻未可核實，標籤最高中落飛，已逐場披露），落飛留意組別未有樣本；尾段（T-3至封盤）中落飛以上組別累計5勝對T-3預期2.673勝（n=26，z≈1.42），跑贏預期但未達改決策點門檻，R7、R9尾段最熱馬無勝出係反例，T-3決策點維持，繼續量度。基本面對市場配對差總和+2.6673（平均每場+0.2964，z=2.169）：方向同v1.2權重0一致（基本面差過市場），唔構成加權理由；再加權門檻要求挑戰者樣本外顯著贏T-3市場，未達。臨場更正0次、突發消息調整0次（9場更易事項無名單內退出/換騎師觸發）。紙上回報（每注HK$10、官方派彩）：首選獨贏-100.0%（投注HK$90、派彩HK$0.00）、三甲主力獨贏-13.2%、3+2名單獨贏-47.9%、三甲主力位置-18.7%、3+2名單位置-15.6%；全部負數，同回測預期一致，9場樣本唔聲稱任何優勢。試行流程對照（試行前五項標準）：(1)準時出名單——初步版16:39發出（目標16:30，遲9分鐘，開跑前完成）；9場臨場版全部開跑前發出，其中R3喺19:39:44發出、距開跑16秒，時間風險照實披露；(2)資料齊兼老實——逐匹投注額全日未有提供，強落飛標明未可核實、唔估數；R2覆盤曾誤讀冠軍（19:22誤報4號辣得金，用戶截圖指出後19:35更正為2號經典多寶，19:40起加雙源核實門檻，其後R3–R9覆盤全經門檻入帳），屬流程事故加即晚修復，照實披露；(3)聊天同工具一致——9場初步/臨場/覆盤全同步工具並逐次核對，唯R2工具覆盤明細因工具未有覆寫已記錄覆盤功能，工具累計層已更正、明細待工具修正功能，ledger為準；(4)覆盤齊全——9場逐場覆盤加本總結完成；(5)唔亂改方向——全日無改權重、無改3+2定義。結構結論：無需改方向。原因：9場未達任何證據門檻（深覆盤門檻200場/20賽日）；覆蓋率低過預設範圍屬尾部波動，未有挑戰者樣本外贏T-3市場；基本面差異方向支持維持權重0；尾段資金增益未達門檻。值得留意嘅變化（未達門檻，繼續量度）：尾段落飛組別跑贏預期（5對2.673）、名單外冠軍集中喺第6名（3場）、冷門備選0勝出（機會約17%，單獨唔出奇）、初步版今日準過臨場版（9場噪音）。工具同步狀態：9場覆盤全入工具（R9 review_id 2026-12-16-HV-R9-review），工具累計9場同ledger一致（R2明細除外，見上）。公開版推送狀態：初步版至R9覆盤逐版推送並以repo檔案讀回核對（R9覆盤commit 847430e3，verified=true），本總結入ledger後同程序推送。"
  },
  {
   "date": "2026-12-20",
   "venue": "ST",
   "venue_zh": "沙田",
   "races": [
    {
     "race_no": 1,
     "start_time_hkt": "12:30",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "逍遙",
         "market_prob": 35.7,
         "market_rank": 1,
         "place_prob": 77.7,
         "fundamental_rank": 2,
         "odds": 2.3,
         "place_odds": 1.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（35.7%，獨贏2.3）；基本面參考排名第2；近1仗0勝、1次入三甲（3）；2檔、負128磅、評分52，潘頓／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "星系之錶",
         "market_prob": 14.4,
         "market_rank": 2,
         "place_prob": 45.7,
         "fundamental_rank": 3,
         "odds": 5.7,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.4%，獨贏5.7）；基本面參考排名第3；近3仗0勝、2次入三甲（2/5/2）；5檔、負129磅、評分53，麥文堅／文家良",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "精算無雙",
         "market_prob": 11.4,
         "market_rank": 3,
         "place_prob": 37.9,
         "fundamental_rank": 1,
         "odds": 7.2,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.4%，獨贏7.2）；基本面參考排名第1；近1仗1勝、1次入三甲（1）；14檔、負135磅、評分59，蔡明紹／蔡約翰",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 7,
         "horse_name": "億寶貝高",
         "market_prob": 8.9,
         "market_rank": 4,
         "place_prob": 30.8,
         "fundamental_rank": 4,
         "odds": 9.2,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "低",
         "reason": "冷門備選：市場排名第4（8.9%，獨贏9.2）；基本面參考排名第4；近績欄空白（初出/未有往績顯示），基本面資料較少；1檔、負128磅、評分52，黎應揚／甘敏斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率31%",
         "risk": "往績資料少，信心受限"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "量子猴王",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 28.6,
         "fundamental_rank": 8,
         "odds": 10,
         "place_odds": 2.8,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏10）；基本面參考排名第8；近5仗0勝、2次入三甲（8/7/3/3/4）；9檔、負124磅、評分48，田泰安／告東尼；早上至今市場概率升+0.81個百分點；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率29%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "早上→初步版：最大升幅係11號量子猴王（+0.81個百分點）。獨贏池HK$3,132,968，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "逍遙",
         "market_prob": 40.6,
         "market_rank": 1,
         "place_prob": 82.9,
         "fundamental_rank": 2,
         "odds": 2.0,
         "place_odds": 1.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（40.6%，獨贏2.0）；基本面參考排名第2；近1仗0勝、1次入三甲（3）；2檔、負128磅、評分52，潘頓／游達榮；落飛標籤輕微受注（參考點至今+1.68個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "星系之錶",
         "market_prob": 13.5,
         "market_rank": 2,
         "place_prob": 45.6,
         "fundamental_rank": 3,
         "odds": 6.0,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.5%，獨贏6.0）；基本面參考排名第3；近3仗0勝、2次入三甲（2/5/2）；5檔、負129磅、評分53，麥文堅／文家良；落飛標籤無明顯變化（參考點至今-0.32個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "精算無雙",
         "market_prob": 10.5,
         "market_rank": 3,
         "place_prob": 37.3,
         "fundamental_rank": 1,
         "odds": 7.7,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.5%，獨贏7.7）；基本面參考排名第1；近1仗1勝、1次入三甲（1）；14檔、負135磅、評分59，蔡明紹／蔡約翰；落飛標籤無明顯變化（參考點至今-0.21個百分點）",
         "risk": "14檔偏外，起步要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "量子猴王",
         "market_prob": 8.4,
         "market_rank": 4,
         "place_prob": 30.8,
         "fundamental_rank": 8,
         "odds": 9.6,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.4%，獨贏9.6）；基本面參考排名第8；近5仗0勝、2次入三甲（8/7/3/3/4）；9檔、負124磅、評分48，田泰安／告東尼；落飛標籤無明顯變化（參考點至今-0.24個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "億寶貝高",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 29.7,
         "fundamental_rank": 4,
         "odds": 10.0,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第4；無本地近績紀錄；1檔、負128磅、評分52，黎應揚／甘敏斯；落飛標籤無明顯變化（參考點至今-0.05個百分點）；爆冷訊號：基本面參考第4高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T12:21+08:00，12:23發出，距開跑6分35秒）：市場頭5同初步版有變（三甲主力6號、2號、1號、冷門備選11號、7號）。參考點至今最大升幅係6號逍遙（+1.68個百分點，標籤輕微受注）。獨贏池HK$8,325,386；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同基線一致。",
       "data_as_of": "2026-12-20T12:21+08:00",
       "issued_at": "2026-12-20T12:23:25+08:00"
      }
     ],
     "race_info": "帆船1400米讓賽 1400米 第四班（條件限制）",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 1,
      "winner_name": "精算無雙",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍1號精算無雙屬三甲主力（臨場排名第3、基本面參考第1、最終賠率7.8）；頭4名：1號精算無雙（三甲主力）、6號逍遙（三甲主力）、11號量子猴王（冷門備選）、12號禪勝閃亮（名單外），名單馬入頭4名共3匹。累計10場：三甲主力命中5場（50.0%，基線60.9%）、3+2覆蓋5場（50.0%，基線78.7%）、冷門備選0、落飛留意0、名單外5。基本面與市場配對log loss差總和+1.8212（10場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.089、修正門檻2.394、修正後p=0.6210，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計5勝對預期3.212勝（n=28）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 1號精算無雙；2: 6號逍遙；3: 11號量子猴王；4: 12號禪勝閃亮；5: 5號人和家盈；6: 13號銳行星；7: 3號創意星輝；8: 7號億寶貝高；9: 4號得得鴻星；10: 14號紫電王；11: 8號三生有運；12: 10號博士生；13: 2號星系之錶；14: 9號綠頂峰",
      "note": "冠軍1號精算無雙（三甲主力、臨場第3、T-3獨贏7.7、最終7.8，獨贏派78.50）勝出；頭4名依次1號精算無雙（三甲主力）、6號逍遙（三甲主力）、11號量子猴王（冷門備選）、12號禪勝閃亮（名單外）；首選6號跑第2名，top1未中。臨場版log loss 2.2505、Brier 1.0025；初步版log loss 2.1723（冠軍初步排第3）；基本面參考log loss 1.4044、冠軍排第1。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：6號逍遙（輕微受注，+1.68pp）跑第2名；10號博士生（無明顯變化，-0.01pp）跑第12名；8號三生有運（無明顯變化，-0.01pp）跑第11名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[6]實際0勝對T-3預期0.406勝（n=1）；最終市場log loss 2.2630 對臨場版 2.2505。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 3,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.250534,
      "logloss_correction": null,
      "logloss_market": 2.250534,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 6,
         "horse_name": "逍遙",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 11.0
        },
        {
         "horse_no": 2,
         "horse_name": "星系之錶",
         "rank": 2,
         "pos": 13,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "精算無雙",
         "rank": 3,
         "pos": 1,
         "win_div": 78.5,
         "pla_div": 17.5
        },
        {
         "horse_no": 11,
         "horse_name": "量子猴王",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 33.5
        },
        {
         "horse_no": 7,
         "horse_name": "億寶貝高",
         "rank": 5,
         "pos": 8,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          1,
          6
         ],
         "names": [
          "精算無雙",
          "逍遙"
         ],
         "div": 43.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          6
         ],
         "names": [
          "精算無雙",
          "逍遙"
         ],
         "div": 21.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          11
         ],
         "names": [
          "精算無雙",
          "量子猴王"
         ],
         "div": 132.5
        },
        {
         "type": "QPL",
         "horses": [
          6,
          11
         ],
         "names": [
          "逍遙",
          "量子猴王"
         ],
         "div": 57.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 78.5,
        "payout_pla": 62.0,
        "payout_total": 140.5,
        "net": 40.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 2,
     "start_time_hkt": "13:00",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "新力飆",
         "market_prob": 18.4,
         "market_rank": 1,
         "place_prob": 48.9,
         "fundamental_rank": 2,
         "odds": 4.4,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.4%，獨贏4.4）；基本面參考排名第2；近6仗0勝、1次入三甲（5/5/5/10/2/5）；13檔、負135磅、評分40，潘頓／蘇偉賢；早上至今市場概率升+1.54個百分點",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "發財金戈",
         "market_prob": 13.1,
         "market_rank": 2,
         "place_prob": 37.5,
         "fundamental_rank": 5,
         "odds": 6.2,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.1%，獨贏6.2）；基本面參考排名第5；近6仗0勝、4次入三甲（3/2/6/2/2/6）；14檔、負128磅、評分33，麥文堅／韋達",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "真叻仔",
         "market_prob": 9.2,
         "market_rank": 3,
         "place_prob": 27.8,
         "fundamental_rank": 9,
         "odds": 8.8,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.2%，獨贏8.8）；基本面參考排名第9；近6仗0勝、1次入三甲（5/12/9/5/2/8）；7檔、負132磅、評分37，紀仁安／鄭俊偉",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "明亮天下",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 24.8,
         "fundamental_rank": 11,
         "odds": 10,
         "place_odds": 4.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第11；近6仗0勝、1次入三甲（4/11/12/3/10/14）；5檔、負134磅、評分39，蔡明紹／羅富全；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率25%",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "君達得",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 24.8,
         "fundamental_rank": 3,
         "odds": 10,
         "place_odds": 3.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第3；近6仗0勝、2次入三甲（11/8/4/2/3/4）；2檔、負131磅、評分36，金誠剛／丁冠豪；爆冷訊號：基本面參考第3高過市場第5；入三甲概率25%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "早上→初步版：最大升幅係1號新力飆（+1.54個百分點）。獨贏池HK$1,794,249，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。 並列提示：[(7, 14, 5)] 位置概率並列（同賠率），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "發財金戈",
         "market_prob": 18.9,
         "market_rank": 1,
         "place_prob": 50.8,
         "fundamental_rank": 5,
         "odds": 4.3,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.9%，獨贏4.3）；基本面參考排名第5；近6仗0勝、4次入三甲（3/2/6/2/2/6）；14檔、負128磅、評分33，麥文堅／韋達；落飛標籤中落飛（參考點至今+2.38個百分點）",
         "risk": "基本面參考只排第5，同市場睇法有分歧；14檔偏外，起步要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "新力飆",
         "market_prob": 18.5,
         "market_rank": 2,
         "place_prob": 50.0,
         "fundamental_rank": 2,
         "odds": 4.4,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.5%，獨贏4.4）；基本面參考排名第2；近6仗0勝、1次入三甲（5/5/5/10/2/5）；13檔、負135磅、評分40，潘頓／蘇偉賢；落飛標籤無明顯變化（參考點至今-0.80個百分點）",
         "risk": "13檔偏外，起步要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "明亮天下",
         "market_prob": 10.4,
         "market_rank": 3,
         "place_prob": 31.7,
         "fundamental_rank": 11,
         "odds": 7.8,
         "place_odds": 3.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.4%，獨贏7.8）；基本面參考排名第11；近6仗0勝、1次入三甲（4/11/12/3/10/14）；5檔、負134磅、評分39，蔡明紹／羅富全；落飛標籤中落飛（參考點至今+2.33個百分點）",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 14,
         "horse_name": "快樂老撾",
         "market_prob": 9.1,
         "market_rank": 4,
         "place_prob": 28.2,
         "fundamental_rank": 1,
         "odds": 8.9,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.1%，獨贏8.9）；基本面參考排名第1；近6仗1勝、3次入三甲（4/3/3/5/1/9）；4檔、負125磅、評分30，袁幸堯／巫偉傑；落飛標籤無明顯變化（參考點至今-0.17個百分點）；爆冷訊號：基本面參考第1高過市場第4",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 4,
         "horse_name": "真叻仔",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.3,
         "fundamental_rank": 9,
         "odds": 11.0,
         "place_odds": 4.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11.0）；基本面參考排名第9；近6仗0勝、1次入三甲（5/12/9/5/2/8）；7檔、負132磅、評分37，紀仁安／鄭俊偉；落飛標籤無明顯變化（參考點至今-0.71個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T12:50+08:00，12:51發出，距開跑8分44秒）：市場頭5同初步版有變（三甲主力11號、1號、2號、冷門備選14號、4號）。參考點至今最大升幅係11號發財金戈（+2.38個百分點，標籤中落飛）。獨贏池HK$7,069,820；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同基線一致。",
       "data_as_of": "2026-12-20T12:50+08:00",
       "issued_at": "2026-12-20T12:51:16+08:00"
      }
     ],
     "race_info": "壁球1600米讓賽 1600米 第五班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 10,
      "winner_name": "勤德皆備",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍10號勤德皆備屬名單外（臨場排名第11、基本面參考第12、最終賠率26）；頭4名：10號勤德皆備（名單外）、13號神駒馬靈（名單外）、7號君達得（名單外）、6號良言一句（名單外），名單馬入頭4名共0匹。累計11場：三甲主力命中5場（45.5%，基線60.9%）、3+2覆蓋5場（45.5%，基線78.7%）、冷門備選0、落飛留意0、名單外6。基本面與市場配對log loss差總和+1.8142（11場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.083、修正門檻2.394、修正後p=0.6249，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計5勝對預期3.556勝（n=31）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 10號勤德皆備；2: 13號神駒馬靈；3: 7號君達得；4: 6號良言一句；5: 5號寫我其誰；6: 14號快樂老撾；7: 4號真叻仔；8: 9號種得好；9: 2號明亮天下；10: 3號馬上盈；11: 8號金風萬里；12: 11號發財金戈；13: 1號新力飆；14: 12號劍無情",
      "note": "冠軍10號勤德皆備（名單外、臨場第11、T-3獨贏24.0、最終26，獨贏派264.50）勝出；頭4名依次10號勤德皆備（名單外）、13號神駒馬靈（名單外）、7號君達得（名單外）、6號良言一句（名單外）；首選11號跑第12名，top1未中。臨場版log loss 3.3851、Brier 1.0438；初步版log loss 3.0449（冠軍初步排第11）；基本面參考log loss 3.3781、冠軍排第12。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：11號發財金戈（中落飛，+2.38pp）跑第12名；2號明亮天下（中落飛，+2.33pp）跑第9名；13號神駒馬靈（無明顯變化，+0.03pp）跑第2名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[1, 13, 14]實際0勝對T-3預期0.344勝（n=3）；最終市場log loss 3.4628 對臨場版 3.3851。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 11,
      "rank_live": 11,
      "rank_correction": null,
      "rank_market": 11,
      "logloss_live": 3.385078,
      "logloss_correction": null,
      "logloss_market": 3.385078,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 11,
         "horse_name": "發財金戈",
         "rank": 1,
         "pos": 12,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "新力飆",
         "rank": 2,
         "pos": 13,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "明亮天下",
         "rank": 3,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 14,
         "horse_name": "快樂老撾",
         "rank": 4,
         "pos": 6,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 4,
         "horse_name": "真叻仔",
         "rank": 5,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 0,
        "payout_total": 0,
        "net": -100
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 3,
     "start_time_hkt": "13:30",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "好好運",
         "market_prob": 30.0,
         "market_rank": 1,
         "place_prob": 70.2,
         "fundamental_rank": 1,
         "odds": 2.7,
         "place_odds": 1.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（30.0%，獨贏2.7）；基本面參考排名第1；近1仗1勝、1次入三甲（1）；11檔、負134磅、評分59，潘頓／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 13,
         "horse_name": "以戰高鋒",
         "market_prob": 18.0,
         "market_rank": 2,
         "place_prob": 51.7,
         "fundamental_rank": 6,
         "odds": 4.5,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "低",
         "reason": "三甲主力：市場排名第2（18.0%，獨贏4.5）；基本面參考排名第6；近績欄空白（初出/未有往績顯示），基本面資料較少；10檔、負127磅、評分52，黎應揚／蔡約翰；早上至今市場概率升+2.00個百分點",
         "risk": "基本面參考只排第6，同市場睇法有分歧；往績資料少，信心受限"
        },
        {
         "rank": 3,
         "horse_no": 14,
         "horse_name": "飛來霸",
         "market_prob": 9.3,
         "market_rank": 3,
         "place_prob": 30.5,
         "fundamental_rank": 4,
         "odds": 8.7,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.3%，獨贏8.7）；基本面參考排名第4；近6仗0勝、2次入三甲（3/11/2/10/12/6）；4檔、負124磅、評分49，艾兆禮／賀賢",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "常嚐發財",
         "market_prob": 9.2,
         "market_rank": 4,
         "place_prob": 30.2,
         "fundamental_rank": 3,
         "odds": 8.8,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.2%，獨贏8.8）；基本面參考排名第3；近6仗1勝、1次入三甲（4/6/10/1/11/10）；14檔、負129磅、評分54，何澤堯／巫偉傑；爆冷訊號：基本面參考第3高過市場第4；入三甲概率30%",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "智仁勇",
         "market_prob": 6.7,
         "market_rank": 5,
         "place_prob": 22.8,
         "fundamental_rank": 8,
         "odds": 12,
         "place_odds": 3.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.7%，獨贏12）；基本面參考排名第8；近1仗0勝、0次入三甲（5）；6檔、負127磅、評分52，霍宏聲／甘敏斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率23%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "早上→初步版：最大升幅係13號以戰高鋒（+2.00個百分點）。獨贏池HK$1,309,110，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "好好運",
         "market_prob": 31.5,
         "market_rank": 1,
         "place_prob": 73.3,
         "fundamental_rank": 1,
         "odds": 2.6,
         "place_odds": 1.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（31.5%，獨贏2.6）；基本面參考排名第1；近1仗1勝、1次入三甲（1）；11檔、負134磅、評分59，潘頓／廖康銘；落飛標籤無明顯變化（參考點至今-1.22個百分點）",
         "risk": "11檔偏外，1000米起步要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 13,
         "horse_name": "以戰高鋒",
         "market_prob": 20.5,
         "market_rank": 2,
         "place_prob": 58.0,
         "fundamental_rank": 6,
         "odds": 4.0,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "低",
         "reason": "三甲主力：市場排名第2（20.5%，獨贏4）；基本面參考排名第6；近績欄空白（初出/未有往績顯示），基本面資料較少；10檔、負127磅、評分52，黎應揚／蔡約翰；落飛標籤中落飛（參考點至今+1.88個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧；往績資料少，信心受限"
        },
        {
         "rank": 3,
         "horse_no": 14,
         "horse_name": "飛來霸",
         "market_prob": 10.8,
         "market_rank": 3,
         "place_prob": 35.7,
         "fundamental_rank": 4,
         "odds": 7.6,
         "place_odds": 2.1,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.8%，獨贏7.6）；基本面參考排名第4；近6仗0勝、2次入三甲（3/11/2/10/12/6）；4檔、負124磅、評分49，艾兆禮／賀賢；落飛標籤輕微受注（參考點至今+1.04個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "常嚐發財",
         "market_prob": 8.7,
         "market_rank": 4,
         "place_prob": 29.7,
         "fundamental_rank": 3,
         "odds": 9.4,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.7%，獨贏9.4）；基本面參考排名第3；近6仗1勝、1次入三甲（4/6/10/1/11/10）；14檔、負129磅、評分54，何澤堯／巫偉傑；落飛標籤無明顯變化（參考點至今-0.28個百分點）；爆冷訊號：基本面參考第3高過市場第4",
         "risk": "14檔偏外，起步要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "智仁勇",
         "market_prob": 5.5,
         "market_rank": 5,
         "place_prob": 19.4,
         "fundamental_rank": 8,
         "odds": 15.0,
         "place_odds": 3.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（5.5%，獨贏15）；基本面參考排名第8；近1仗0勝、0次入三甲（5）；6檔、負127磅、評分52，霍宏聲／甘敏斯；落飛標籤無明顯變化（參考點至今-0.83個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T13:18+08:00，13:20發出，距開跑9分11秒）：市場頭5同初步版一致（三甲主力2號、13號、14號、冷門備選4號、11號）。參考點（12:55快照，約T-35）至今最大升幅係13號以戰高鋒（+1.88個百分點，標籤中落飛）。獨贏池HK$7,484,967；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項第3場「--」，無退出/後備/換騎師/裝備變更；欄位核對：臨場官方排位表逐欄同基線一致（0項差異）。形勢：熱門主導（2號好好運市場勝率31.5%）。",
       "data_as_of": "2026-12-20T13:18+08:00",
       "issued_at": "2026-12-20T13:20:48+08:00"
      }
     ],
     "race_info": "亞運中國香港獎牌運動員盃（讓賽） 1000米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 14,
      "winner_name": "飛來霸",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍14號飛來霸屬三甲主力（臨場排名第3、基本面參考第4、最終賠率7.2）；頭4名：14號飛來霸（三甲主力）、4號常嚐發財（冷門備選）、8號出類拔萃（名單外）、5號星河龍駒（名單外），名單馬入頭4名共2匹。累計12場：三甲主力命中6場（50.0%，基線60.9%）、3+2覆蓋6場（50.0%，基線78.7%）、冷門備選0、落飛留意0、名單外6。基本面與市場配對log loss差總和+2.2661（12場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.339、修正門檻2.394、修正後p=0.4500，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計5勝對預期3.698勝（n=33）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 14號飛來霸；2: 4號常嚐發財；3: 8號出類拔萃；4: 5號星河龍駒；5: 2號好好運；6: 10號醒眼光；7: 1號騰昇瀧駒；8: 9號布丁快跑；9: 13號以戰高鋒；10: 7號立馬行動；11: 11號智仁勇；12: 3號勇冠群英；13: 12號浪淘金；14: 6號綫路福星",
      "note": "冠軍14號飛來霸（三甲主力、臨場第3、T-3獨贏7.6、最終7.2，獨贏派72.50）勝出；頭4名依次14號飛來霸（三甲主力）、4號常嚐發財（冷門備選）、8號出類拔萃（名單外）、5號星河龍駒（名單外）；首選2號跑第5名，top1未中。臨場版log loss 2.2275、Brier 0.9551；初步版log loss 2.3753（冠軍初步排第3）；基本面參考log loss 2.6795、冠軍排第4。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：13號以戰高鋒（中落飛，+1.88pp）跑第9名；14號飛來霸（輕微受注，+1.04pp）跑第1名；3號勇冠群英（輕微受注，+0.81pp）跑第12名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[4, 11]實際0勝對T-3預期0.142勝（n=2）；最終市場log loss 2.1739 對臨場版 2.2275。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 3,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.227524,
      "logloss_correction": null,
      "logloss_market": 2.227524,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "好好運",
         "rank": 1,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 13,
         "horse_name": "以戰高鋒",
         "rank": 2,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 14,
         "horse_name": "飛來霸",
         "rank": 3,
         "pos": 1,
         "win_div": 72.5,
         "pla_div": 22.0
        },
        {
         "horse_no": 4,
         "horse_name": "常嚐發財",
         "rank": 4,
         "pos": 2,
         "win_div": null,
         "pla_div": 16.5
        },
        {
         "horse_no": 11,
         "horse_name": "智仁勇",
         "rank": 5,
         "pos": 11,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          4,
          14
         ],
         "names": [
          "常嚐發財",
          "飛來霸"
         ],
         "div": 130.0
        },
        {
         "type": "QPL",
         "horses": [
          4,
          14
         ],
         "names": [
          "常嚐發財",
          "飛來霸"
         ],
         "div": 46.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 72.5,
        "payout_pla": 38.5,
        "payout_total": 111.0,
        "net": 11.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 4,
     "start_time_hkt": "14:05",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "猛將兄",
         "market_prob": 16.7,
         "market_rank": 1,
         "place_prob": 45.7,
         "fundamental_rank": 6,
         "odds": 4.9,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（16.7%，獨贏4.9）；基本面參考排名第6；近6仗0勝、2次入三甲（2/8/3/9/14/5）；7檔、負125磅、評分30，潘頓／黎昭昇",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "勝在當下",
         "market_prob": 14.1,
         "market_rank": 2,
         "place_prob": 40.1,
         "fundamental_rank": 1,
         "odds": 5.8,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.1%，獨贏5.8）；基本面參考排名第1；近6仗1勝、1次入三甲（1/9/6/12/9/9）；6檔、負133磅、評分38，杜苑欣／羅富全；早上至今市場概率升+3.04個百分點",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 9,
         "horse_name": "大浪園田",
         "market_prob": 10.2,
         "market_rank": 3,
         "place_prob": 30.7,
         "fundamental_rank": 3,
         "odds": 8.0,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.2%，獨贏8.0）；基本面參考排名第3；近6仗1勝、3次入三甲（3/4/3/1/14/13）；3檔、負129磅、評分34，蔡明紹／鄭俊偉",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "龍之尊",
         "market_prob": 9.5,
         "market_rank": 4,
         "place_prob": 28.8,
         "fundamental_rank": 8,
         "odds": 8.6,
         "place_odds": 3.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.5%，獨贏8.6）；基本面參考排名第8；近6仗0勝、1次入三甲（5/6/13/10/10/3）；11檔、負135磅、評分40，麥文堅／游達榮；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率29%",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 4,
         "horse_name": "悠然常勝",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 25.2,
         "fundamental_rank": 7,
         "odds": 10,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏10）；基本面參考排名第7；近6仗0勝、2次入三甲（3/12/2/8/8/7）；12檔、負133磅、評分38，黎應揚／巫偉傑；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率25%",
         "risk": "12檔偏外，沙田要蝕位"
        }
       ],
       "summary": "早上→初步版：最大升幅係6號勝在當下（+3.04個百分點）。獨贏池HK$1,054,022，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。 並列提示：[(4, 5, 5)] 位置概率並列（同賠率），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "猛將兄",
         "market_prob": 20.3,
         "market_rank": 1,
         "place_prob": 53.1,
         "fundamental_rank": 6,
         "odds": 4.0,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（20.3%，獨贏4.0）；基本面參考排名第6；近6仗0勝、2次入三甲（2/8/3/9/14/5）；7檔、負125磅、評分30，潘頓／黎昭昇；落飛標籤中落飛（參考點至今+4.31個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "勝在當下",
         "market_prob": 13.5,
         "market_rank": 2,
         "place_prob": 39.2,
         "fundamental_rank": 1,
         "odds": 6.0,
         "place_odds": 2.2,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.5%，獨贏6.0）；基本面參考排名第1；近6仗1勝、1次入三甲（1/9/6/12/9/9）；6檔、負133磅、評分38，杜苑欣／羅富全；落飛標籤輕微受注（參考點至今+0.80個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 9,
         "horse_name": "大浪園田",
         "market_prob": 10.0,
         "market_rank": 3,
         "place_prob": 30.4,
         "fundamental_rank": 3,
         "odds": 8.1,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.0%，獨贏8.1）；基本面參考排名第3；近6仗1勝、3次入三甲（3/4/3/1/14/13）；3檔、負129磅、評分34，蔡明紹／鄭俊偉；落飛標籤無明顯變化（參考點至今-0.16個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "源好運",
         "market_prob": 8.5,
         "market_rank": 4,
         "place_prob": 26.4,
         "fundamental_rank": 9,
         "odds": 9.5,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.5%，獨贏9.5）；基本面參考排名第9；近6仗0勝、1次入三甲（7/3/4/7/5/9）；9檔、負133磅、評分38，奧爾民／廖康銘；落飛標籤無明顯變化（參考點至今+0.40個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "龍之尊",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.2,
         "fundamental_rank": 8,
         "odds": 10.0,
         "place_odds": 4.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10.0）；基本面參考排名第8；近6仗0勝、1次入三甲（5/6/13/10/10/3）；11檔、負135磅、評分40，麥文堅／游達榮；落飛標籤無明顯變化（參考點至今-0.46個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T13:55+08:00，13:57發出，距開跑7分30秒）：市場頭5同初步版有變（三甲主力11號、6號、9號、冷門備選5號、1號）。參考點至今最大升幅係11號猛將兄（+4.31個百分點，標籤中落飛）。獨贏池HK$7,662,812；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同基線一致。並列註明：1號龍之尊同12號五福星獨贏同為10.0、市場勝率同為8.1%，並列第5/6名跨越3+2邊界，引擎按較細馬號排1號第5名入冷門備選、12號第6名。更易事項第4場「--」，無退出/後備/換騎師/裝備變更；後備皇金合、摯友心得未補上。形勢：熱門主導（11號猛將兄市場勝率20.3%）。",
       "data_as_of": "2026-12-20T13:55+08:00",
       "issued_at": "2026-12-20T13:57:30+08:00"
      }
     ],
     "race_info": "游泳1200米讓賽 1200米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 10,
      "winner_name": "爆熱",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍10號爆熱屬名單外（臨場排名第9、基本面參考第5、最終賠率9.6）；頭4名：10號爆熱（名單外）、4號悠然常勝（名單外）、9號大浪園田（三甲主力）、5號源好運（冷門備選），名單馬入頭4名共2匹。累計13場：三甲主力命中6場（46.2%，基線60.9%）、3+2覆蓋6場（46.2%，基線78.7%）、冷門備選0、落飛留意0、名單外7。基本面與市場配對log loss差總和+1.9971（13場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.143、修正門檻2.394、修正後p=0.5835，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計5勝對預期4.099勝（n=37）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 10號爆熱；2: 4號悠然常勝；3: 9號大浪園田；4: 5號源好運；5: 7號機械騎士；6: 3號勝利君子；7: 2號萬里鵬躍；8: 8號觀萬象；9: 12號五福星；10: 6號勝在當下；11: 11號猛將兄；12: 1號龍之尊",
      "note": "冠軍10號爆熱（名單外、臨場第9、T-3獨贏11.0、最終9.6，獨贏派96.00）勝出；頭4名依次10號爆熱（名單外）、4號悠然常勝（名單外）、9號大浪園田（三甲主力）、5號源好運（冷門備選）；首選11號跑第11名，top1未中。臨場版log loss 2.6083、Brier 0.9620；初步版log loss 2.5996（冠軍初步排第8）；基本面參考log loss 2.3393、冠軍排第5。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：11號猛將兄（中落飛，+4.31pp）跑第11名；6號勝在當下（輕微受注，+0.80pp）跑第10名；12號五福星（無明顯變化，+0.71pp）跑第9名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[1, 5, 6, 9]實際0勝對T-3預期0.401勝（n=4）；最終市場log loss 2.4611 對臨場版 2.6083。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 8,
      "rank_live": 9,
      "rank_correction": null,
      "rank_market": 9,
      "logloss_live": 2.608323,
      "logloss_correction": null,
      "logloss_market": 2.608323,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 11,
         "horse_name": "猛將兄",
         "rank": 1,
         "pos": 11,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "勝在當下",
         "rank": 2,
         "pos": 10,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "大浪園田",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 21.0
        },
        {
         "horse_no": 5,
         "horse_name": "源好運",
         "rank": 4,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "龍之尊",
         "rank": 5,
         "pos": 12,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 21.0,
        "payout_total": 21.0,
        "net": -79.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 5,
     "start_time_hkt": "14:35",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "正本善心",
         "market_prob": 24.7,
         "market_rank": 1,
         "place_prob": 61.9,
         "fundamental_rank": 2,
         "odds": 3.3,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.7%，獨贏3.3）；基本面參考排名第2；近1仗0勝、1次入三甲（3）；5檔、負122磅、評分67，潘頓／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "錶之極光",
         "market_prob": 16.3,
         "market_rank": 2,
         "place_prob": 46.8,
         "fundamental_rank": 4,
         "odds": 5.0,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.3%，獨贏5.0）；基本面參考排名第4；近6仗0勝、2次入三甲（9/6/3/3/5/7）；2檔、負127磅、評分72，麥文堅／文家良",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "肯佩斯",
         "market_prob": 11.5,
         "market_rank": 3,
         "place_prob": 35.4,
         "fundamental_rank": 3,
         "odds": 7.1,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.5%，獨贏7.1）；基本面參考排名第3；近6仗2勝、2次入三甲（6/1/1/7/9/4）；7檔、負125磅、評分70，奧爾民／賀賢",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "超寫意",
         "market_prob": 10.2,
         "market_rank": 4,
         "place_prob": 32.0,
         "fundamental_rank": 1,
         "odds": 8.0,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.2%，獨贏8.0）；基本面參考排名第1；近6仗1勝、3次入三甲（5/10/2/2/1/9）；4檔、負135磅、評分80，袁幸堯／姚本輝；爆冷訊號：基本面參考第1高過市場第4；入三甲概率32%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "嘉應勇將",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 26.2,
         "fundamental_rank": 9,
         "odds": 10,
         "place_odds": 4.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏10）；基本面參考排名第9；近6仗0勝、1次入三甲（4/9/12/3/9/7）；10檔、負122磅、評分67，鍾易禮／告東尼；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "早上→初步版：最大升幅係6號正本善心（+0.71個百分點）。獨贏池HK$1,023,048，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "正本善心",
         "market_prob": 22.0,
         "market_rank": 1,
         "place_prob": 57.9,
         "fundamental_rank": 2,
         "odds": 3.7,
         "place_odds": 1.9,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.0%，獨贏3.7）；基本面參考排名第2；近6仗0勝、1次入三甲（3）；5檔、負122磅、評分67，潘頓／甘敏斯；落飛標籤退熱（參考點至今-5.04個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "肯佩斯",
         "market_prob": 19.0,
         "market_rank": 2,
         "place_prob": 52.4,
         "fundamental_rank": 3,
         "odds": 4.3,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（19.0%，獨贏4.3）；基本面參考排名第3；近6仗2勝、2次入三甲（6/1/1/7/9/4）；7檔、負125磅、評分70，奧爾民／賀賢；落飛標籤中落飛（參考點至今+6.27個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "錶之極光",
         "market_prob": 13.8,
         "market_rank": 3,
         "place_prob": 41.3,
         "fundamental_rank": 4,
         "odds": 5.9,
         "place_odds": 2.2,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.8%，獨贏5.9）；基本面參考排名第4；近6仗0勝、2次入三甲（9/6/3/3/5/7）；2檔、負127磅、評分72，麥文堅／文家良；落飛標籤退熱（參考點至今-2.11個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "嘉應勇將",
         "market_prob": 9.7,
         "market_rank": 4,
         "place_prob": 30.7,
         "fundamental_rank": 9,
         "odds": 8.4,
         "place_odds": 3.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.7%，獨贏8.4）；基本面參考排名第9；近6仗0勝、1次入三甲（4/9/12/3/9/7）；10檔、負122磅、評分67，鍾易禮／告東尼；落飛標籤輕微受注（參考點至今+1.33個百分點）；爆冷訊號：入三甲概率31%唔低",
         "risk": "基本面參考只排第9，同市場睇法有分歧；10檔偏外，全天候跑道要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "超寫意",
         "market_prob": 9.3,
         "market_rank": 5,
         "place_prob": 29.5,
         "fundamental_rank": 1,
         "odds": 8.8,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.3%，獨贏8.8）；基本面參考排名第1；近6仗1勝、3次入三甲（5/10/2/2/1/9）；4檔、負135磅、評分80，袁幸堯／姚本輝；落飛標籤無明顯變化（參考點至今-0.76個百分點）；爆冷訊號：基本面參考第1高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T14:27+08:00，14:29發出，距開跑5分25秒）：市場頭5同初步版名單相同、次序有變（三甲主力6號、3號、2號，冷門備選5號、1號）。參考點（14:04）至今最大升幅係3號肯佩斯（+6.27個百分點，標籤中落飛）；6號正本善心參考點至今回落5.04個百分點（退熱）但仍居市場第1（22.0%）。獨贏池HK$8,803,900；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同基線一致。更易事項第5場「--」，無退出/後備/換騎師/裝備變更。形勢：資金轉向（3號肯佩斯持續受注，熱門6號退熱但仍領先）。",
       "data_as_of": "2026-12-20T14:27+08:00",
       "issued_at": "2026-12-20T14:29:34+08:00"
      }
     ],
     "race_info": "賽艇1200米讓賽 1200米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 3,
      "winner_name": "肯佩斯",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍3號肯佩斯屬三甲主力（臨場排名第2、基本面參考第3、最終賠率5.8）；頭4名：3號肯佩斯（三甲主力）、5號嘉應勇將（冷門備選）、1號超寫意（冷門備選）、7號富心星（名單外），名單馬入頭4名共3匹（頭3名全屬名單）。累計14場：三甲主力命中7場（50.0%，基線60.9%）、3+2覆蓋7場（50.0%，基線78.7%）、冷門備選0、落飛留意0、名單外7。基本面與市場配對log loss差總和+2.3379（14場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.334、修正門檻2.394、修正後p=0.4531，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計5勝對預期4.458勝（n=39）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 3號肯佩斯；2: 5號嘉應勇將；3: 1號超寫意；4: 7號富心星；5: 2號錶之極光；6: 4號天王星；7: 10號年少首領；8: 11號自動自覺；9: 12號競駿非凡；10: 9號嘉應騰飛；11: 6號正本善心；12: 8號街霸",
      "note": "冠軍3號肯佩斯（三甲主力、臨場第2、T-3獨贏4.3、最終5.8，獨贏派58.50）勝出；頭4名依次3號肯佩斯（三甲主力）、5號嘉應勇將（冷門備選）、1號超寫意（冷門備選）、7號富心星（名單外）；首選6號正本善心跑第11名，top1未中。臨場版log loss 1.6630、Brier 0.7545；初步版log loss 2.1647（冠軍初步排第3）；基本面參考log loss 2.0038、冠軍排第3。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：3號肯佩斯（中落飛，+6.27pp）跑第1名；5號嘉應勇將（輕微受注，+1.33pp）跑第2名；10號年少首領（無明顯變化，+0.55pp）跑第7名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。冠軍3號臨場中落飛（+6.27pp）命中；尾段（臨場版至最終賠率）：中落飛以上組別[2, 6]實際0勝對T-3預期0.358勝（n=2），尾段大熱6號（最終2.4）跑第11名；最終市場log loss 1.9592 對臨場版 1.6630，尾段資金今場跑輸T-3預期。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 3,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.663002,
      "logloss_correction": null,
      "logloss_market": 1.663002,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 6,
         "horse_name": "正本善心",
         "rank": 1,
         "pos": 11,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "肯佩斯",
         "rank": 2,
         "pos": 1,
         "win_div": 58.5,
         "pla_div": 18.0
        },
        {
         "horse_no": 2,
         "horse_name": "錶之極光",
         "rank": 3,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "嘉應勇將",
         "rank": 4,
         "pos": 2,
         "win_div": null,
         "pla_div": 43.0
        },
        {
         "horse_no": 1,
         "horse_name": "超寫意",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 36.0
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          3,
          5
         ],
         "names": [
          "肯佩斯",
          "嘉應勇將"
         ],
         "div": 416.0
        },
        {
         "type": "QPL",
         "horses": [
          3,
          5
         ],
         "names": [
          "肯佩斯",
          "嘉應勇將"
         ],
         "div": 122.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          3
         ],
         "names": [
          "超寫意",
          "肯佩斯"
         ],
         "div": 90.5
        },
        {
         "type": "QPL",
         "horses": [
          1,
          5
         ],
         "names": [
          "超寫意",
          "嘉應勇將"
         ],
         "div": 236.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 58.5,
        "payout_pla": 97.0,
        "payout_total": 155.5,
        "net": 55.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 6,
     "start_time_hkt": "15:05",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "錶之光速",
         "market_prob": 21.3,
         "market_rank": 1,
         "place_prob": 55.2,
         "fundamental_rank": 1,
         "odds": 3.8,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.3%，獨贏3.8）；基本面參考排名第1；近3仗1勝、1次入三甲（1/11/5）；3檔、負133磅、評分57，艾兆禮／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 7,
         "horse_name": "鬥破蒼穹",
         "market_prob": 12.5,
         "market_rank": 2,
         "place_prob": 36.8,
         "fundamental_rank": 3,
         "odds": 6.5,
         "place_odds": 2.7,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.5%，獨贏6.5）；基本面參考排名第3；近2仗0勝、1次入三甲（3/7）；4檔、負128磅、評分52，潘頓／游達榮；早上至今市場概率升+0.87個百分點",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 11,
         "horse_name": "飛馬精英",
         "market_prob": 12.5,
         "market_rank": 3,
         "place_prob": 36.8,
         "fundamental_rank": 4,
         "odds": 6.5,
         "place_odds": 2.5,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.5%，獨贏6.5）；基本面參考排名第4；近4仗0勝、2次入三甲（3/3/4/10）；8檔、負128磅、評分52，麥文堅／廖康銘；早上至今市場概率升+1.19個百分點",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "正本唐心",
         "market_prob": 10.4,
         "market_rank": 4,
         "place_prob": 31.6,
         "fundamental_rank": 6,
         "odds": 7.8,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.4%，獨贏7.8）；基本面參考排名第6；近6仗0勝、1次入三甲（6/4/11/7/3/6）；6檔、負132磅、評分56，奧爾民／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率32%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "成就非凡",
         "market_prob": 8.6,
         "market_rank": 5,
         "place_prob": 26.8,
         "fundamental_rank": 7,
         "odds": 9.4,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.6%，獨贏9.4）；基本面參考排名第7；近3仗0勝、1次入三甲（2/5/4）；5檔、負128磅、評分52，艾道拿／黎昭昇；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "早上→初步版：最大升幅係6號精益大將（+1.33個百分點）。獨贏池HK$1,017,143，彩池已過百萬，郁動有一定參考價值；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "錶之光速",
         "market_prob": 25.5,
         "market_rank": 1,
         "place_prob": 63.4,
         "fundamental_rank": 1,
         "odds": 3.2,
         "place_odds": 2.0,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.5%，獨贏3.2）；基本面參考排名第1；近6仗1勝、1次入三甲（1/11/5）；3檔、負133磅、評分57，艾兆禮／蔡約翰；落飛標籤中落飛（參考點至今+2.13個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 7,
         "horse_name": "鬥破蒼穹",
         "market_prob": 16.3,
         "market_rank": 2,
         "place_prob": 47.1,
         "fundamental_rank": 3,
         "odds": 5.0,
         "place_odds": 2.5,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.3%，獨贏5.0）；基本面參考排名第3；近6仗0勝、1次入三甲（3/7）；4檔、負128磅、評分52，潘頓／游達榮；落飛標籤中落飛（參考點至今+2.69個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 11,
         "horse_name": "飛馬精英",
         "market_prob": 11.5,
         "market_rank": 3,
         "place_prob": 35.6,
         "fundamental_rank": 4,
         "odds": 7.1,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.5%，獨贏7.1）；基本面參考排名第4；近6仗0勝、2次入三甲（3/3/4/10）；8檔、負128磅、評分52，麥文堅／廖康銘；落飛標籤無明顯變化（參考點至今-0.19個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "成就非凡",
         "market_prob": 9.6,
         "market_rank": 4,
         "place_prob": 30.5,
         "fundamental_rank": 7,
         "odds": 8.5,
         "place_odds": 2.6,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.6%，獨贏8.5）；基本面參考排名第7；近6仗0勝、1次入三甲（2/5/4）；5檔、負128磅、評分52，艾道拿／黎昭昇；落飛標籤退熱（參考點至今-2.26個百分點）；爆冷訊號：入三甲概率31%唔低",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "精益大將",
         "market_prob": 9.1,
         "market_rank": 5,
         "place_prob": 29.0,
         "fundamental_rank": 5,
         "odds": 9.0,
         "place_odds": 1.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.1%，獨贏9.0）；基本面參考排名第5；近6仗0勝、1次入三甲（5/3）；12檔、負129磅、評分53，黎應揚／姚本輝；落飛標籤無明顯變化（參考點至今+0.63個百分點）；爆冷訊號：入三甲概率29%唔低",
         "risk": "12檔偏外，沙田C+3賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T14:55+08:00，14:59發出，距開跑5分17秒）：市場頭5同初步版有變（初步版[3, 5, 7, 10, 11]→臨場[3, 6, 7, 10, 11]）（三甲主力3號、7號、11號，冷門備選10號、6號）。參考點（14:27）至今最大升幅係7號鬥破蒼穹（+2.69個百分點，標籤中落飛）。獨贏池HK$8,890,266；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同基線一致。更易事項第6場「--」，無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-20T14:55+08:00",
       "issued_at": "2026-12-20T14:59:42+08:00"
      }
     ],
     "race_info": "七人欖球1400米讓賽 1400米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 11,
      "winner_name": "飛馬精英",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍11號飛馬精英屬三甲主力（臨場排名第3、基本面參考第4、最終賠率9.7）；頭4名：11號飛馬精英（三甲主力）、7號鬥破蒼穹（三甲主力）、10號成就非凡（冷門備選）、3號錶之光速（三甲主力），名單馬入頭4名共4匹。累計15場：三甲主力命中8場（53.3%，基線60.9%）、3+2覆蓋8場（53.3%，基線78.7%）、冷門備選0、落飛留意0、名單外7。基本面與市場配對log loss差總和+2.6212（15場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.496、修正門檻2.394、修正後p=0.3520，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計5勝對預期4.644勝（n=41）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 11號飛馬精英；2: 7號鬥破蒼穹；3: 10號成就非凡；4: 3號錶之光速；5: 6號精益大將；6: 13號錶之翠河；7: 2號咕嚕快跑；8: 5號正本唐心；9: 1號十二神將；10: 12號天罡北斗；11: 4號佛亮老撾；12: 8號綫路高頻；13: 14號抱百嶺；14: 9號恆駿勁駒",
      "note": "冠軍11號飛馬精英（三甲主力、臨場第3、T-3獨贏7.1、最終9.7，獨贏派97.00）勝出；頭4名依次11號飛馬精英（三甲主力）、7號鬥破蒼穹（三甲主力）、10號成就非凡（冷門備選）、3號錶之光速（三甲主力）；首選3號跑第4名，top1未中。臨場版log loss 2.1631、Brier 0.9057；初步版log loss 2.0833（冠軍初步排第3）；基本面參考log loss 2.4463、冠軍排第4。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：7號鬥破蒼穹（中落飛，+2.69pp）跑第2名；3號錶之光速（中落飛，+2.13pp）跑第4名；6號精益大將（無明顯變化，+0.63pp）跑第5名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[6, 10]實際0勝對T-3預期0.187勝（n=2）；最終市場log loss 2.4740 對臨場版 2.1631。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 3,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.163067,
      "logloss_correction": null,
      "logloss_market": 2.163067,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 3,
         "horse_name": "錶之光速",
         "rank": 1,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 7,
         "horse_name": "鬥破蒼穹",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 23.5
        },
        {
         "horse_no": 11,
         "horse_name": "飛馬精英",
         "rank": 3,
         "pos": 1,
         "win_div": 97.0,
         "pla_div": 26.0
        },
        {
         "horse_no": 10,
         "horse_name": "成就非凡",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 17.0
        },
        {
         "horse_no": 6,
         "horse_name": "精益大將",
         "rank": 5,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          7,
          11
         ],
         "names": [
          "鬥破蒼穹",
          "飛馬精英"
         ],
         "div": 319.5
        },
        {
         "type": "QPL",
         "horses": [
          7,
          11
         ],
         "names": [
          "鬥破蒼穹",
          "飛馬精英"
         ],
         "div": 97.0
        },
        {
         "type": "QPL",
         "horses": [
          10,
          11
         ],
         "names": [
          "成就非凡",
          "飛馬精英"
         ],
         "div": 70.0
        },
        {
         "type": "QPL",
         "horses": [
          7,
          10
         ],
         "names": [
          "鬥破蒼穹",
          "成就非凡"
         ],
         "div": 61.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 97.0,
        "payout_pla": 66.5,
        "payout_total": 163.5,
        "net": 63.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 7,
     "start_time_hkt": "15:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "紫荊飛躍",
         "market_prob": 19.8,
         "market_rank": 1,
         "place_prob": 51.8,
         "fundamental_rank": 1,
         "odds": 4.1,
         "place_odds": 1.2,
         "steam_label": "輕微郁動（細池）",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.8%，獨贏4.1）；基本面參考排名第1；近2仗1勝、2次入三甲（3/1）；5檔、負135磅、評分60，麥文堅／游達榮；早上至今市場概率升+0.90個百分點",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 10,
         "horse_name": "騰達勇士",
         "market_prob": 12.9,
         "market_rank": 2,
         "place_prob": 37.4,
         "fundamental_rank": 9,
         "odds": 6.3,
         "place_odds": 2.6,
         "steam_label": "輕微郁動（細池）",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.9%，獨贏6.3）；基本面參考排名第9；近6仗1勝、1次入三甲（6/1/5/8/12/10）；1檔、負122磅、評分47，黃智弘／方嘉柏；早上至今市場概率升+0.75個百分點",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "華麗再贏",
         "market_prob": 9.9,
         "market_rank": 3,
         "place_prob": 29.9,
         "fundamental_rank": 2,
         "odds": 8.2,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.9%，獨贏8.2）；基本面參考排名第2；近6仗1勝、3次入三甲（7/1/3/4/8/2）；3檔、負128磅、評分53，杜苑欣／沈集成",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "火焰閃爍",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 25.1,
         "fundamental_rank": 6,
         "odds": 10,
         "place_odds": 4.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第6；近6仗0勝、0次入三甲（4/11/7/7/13/6）；9檔、負135磅、評分60，班德禮／大衛希斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率25%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "天蓬貓",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.1,
         "fundamental_rank": 5,
         "odds": 10,
         "place_odds": 3.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第5；近6仗1勝、2次入三甲（5/1/6/4/4/2）；13檔、負121磅、評分46，何澤堯／伍鵬志；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率25%",
         "risk": "13檔偏外，沙田要蝕位"
        }
       ],
       "summary": "早上→初步版：最大升幅係2號紫荊飛躍（+0.90個百分點）。獨贏池HK$890,396，彩池未過百萬（細池），郁動只作輕微參考，標籤已打折；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "紫荊飛躍",
         "market_prob": 21.6,
         "market_rank": 1,
         "place_prob": 55.8,
         "fundamental_rank": 1,
         "odds": 3.8,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.6%，獨贏3.8）；基本面參考排名第1；近2仗1勝、2次入三甲（3/1）；5檔、負135磅、評分60，麥文堅／游達榮；落飛標籤無明顯變化（參考點至今-0.69個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "華麗再贏",
         "market_prob": 12.8,
         "market_rank": 2,
         "place_prob": 37.8,
         "fundamental_rank": 2,
         "odds": 6.4,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.8%，獨贏6.4）；基本面參考排名第2；近6仗1勝、3次入三甲（7/1/3/4/8/2）；3檔、負128磅、評分53，杜苑欣／沈集成；落飛標籤中落飛（參考點至今+2.54個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "澄心知遇",
         "market_prob": 12.1,
         "market_rank": 3,
         "place_prob": 36.0,
         "fundamental_rank": 4,
         "odds": 6.8,
         "place_odds": 2.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.1%，獨贏6.8）；基本面參考排名第4；近6仗1勝、2次入三甲（1/5/2/7/13/13）；11檔、負131磅、評分56，艾道拿／蔡約翰；落飛標籤中落飛（參考點至今+2.95個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "騰達勇士",
         "market_prob": 9.2,
         "market_rank": 4,
         "place_prob": 28.5,
         "fundamental_rank": 9,
         "odds": 8.9,
         "place_odds": 3.2,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.2%，獨贏8.9）；基本面參考排名第9；近6仗1勝、1次入三甲（6/1/5/8/12/10）；1檔、負122磅、評分47，黃智弘／方嘉柏；落飛標籤退熱（參考點至今-2.58個百分點）；爆冷訊號：入三甲概率29%唔低",
         "risk": "基本面參考只排第9，同市場睇法有分歧；參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "領駿先鋒",
         "market_prob": 8.7,
         "market_rank": 5,
         "place_prob": 27.2,
         "fundamental_rank": 11,
         "odds": 9.4,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.7%，獨贏9.4）；基本面參考排名第11；近3仗0勝、0次入三甲（5/10/7）；14檔、負125磅、評分50，潘頓／葉楚航；落飛標籤無明顯變化（參考點至今+0.71個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "基本面參考只排第11，同市場睇法有分歧；14檔偏外，沙田C+3賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T15:32+08:00，15:34發出，距開跑5分06秒）：市場頭5同初步版有變（初步版[1, 2, 6, 10, 11]→臨場[2, 5, 6, 7, 10]）（三甲主力2號、6號、5號，冷門備選10號、7號）。參考點（15:05）至今最大升幅係5號澄心知遇（+2.95個百分點，標籤中落飛）。熱門主導形勢以臨場市場為準。獨贏池HK$10,467,623；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同基線一致。更易事項第7場「--」，無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-20T15:32+08:00",
       "issued_at": "2026-12-20T15:34:53+08:00"
      }
     ],
     "race_info": "滑浪風帆及三項鐵人1600米讓賽 1600米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 14,
      "winner_name": "越駿齊歡",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍14號越駿齊歡屬名單外（臨場排名第9、基本面參考第14、最終賠率26）；頭4名：14號越駿齊歡（名單外）、6號華麗再贏（三甲主力）、2號紫荊飛躍（三甲主力）、7號領駿先鋒（冷門備選），名單馬入頭4名共3匹。累計16場：三甲主力命中8場（50.0%，基線60.9%）、3+2覆蓋8場（50.0%，基線78.7%）、冷門備選0、落飛留意0、名單外8。基本面與市場配對log loss差總和+3.0783（16場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.738、修正門檻2.394、修正後p=0.2268，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計5勝對預期4.989勝（n=43）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 14號越駿齊歡；2: 6號華麗再贏；3: 2號紫荊飛躍；4: 7號領駿先鋒；5: 1號火焰閃爍；6: 8號帝豪先鋒；7: 11號天蓬貓；8: 9號安康盛勢；9: 10號騰達勇士；10: 5號澄心知遇；11: 3號皇仁歡星；12: 12號時尚歡笑；13: 4號逍遙騎士；14: 13號開心三多",
      "note": "冠軍14號越駿齊歡（名單外、臨場第9、T-3獨贏24、最終26，獨贏派260.50）勝出；頭4名依次14號越駿齊歡（名單外）、6號華麗再贏（三甲主力）、2號紫荊飛躍（三甲主力）、7號領駿先鋒（冷門備選）；首選2號跑第3名，top1未中。臨場版log loss 3.3746、Brier 1.0451；初步版log loss 3.1522（冠軍初步排第9）；基本面參考log loss 3.8317、冠軍排第14。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：5號澄心知遇（中落飛，+2.95pp）跑第10名；6號華麗再贏（中落飛，+2.54pp）跑第2名；7號領駿先鋒（無明顯變化，+0.71pp）跑第4名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[2, 6]實際0勝對T-3預期0.345勝（n=2）；最終市場log loss 3.4688 對臨場版 3.3746。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 9,
      "rank_live": 9,
      "rank_correction": null,
      "rank_market": 9,
      "logloss_live": 3.374624,
      "logloss_correction": null,
      "logloss_market": 3.374624,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "紫荊飛躍",
         "rank": 1,
         "pos": 3,
         "win_div": null,
         "pla_div": 15.0
        },
        {
         "horse_no": 6,
         "horse_name": "華麗再贏",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 19.0
        },
        {
         "horse_no": 5,
         "horse_name": "澄心知遇",
         "rank": 3,
         "pos": 10,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 10,
         "horse_name": "騰達勇士",
         "rank": 4,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 7,
         "horse_name": "領駿先鋒",
         "rank": 5,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          2,
          6
         ],
         "names": [
          "紫荊飛躍",
          "華麗再贏"
         ],
         "div": 38.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 34.0,
        "payout_total": 34.0,
        "net": -66.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 8,
     "start_time_hkt": "16:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "一世美麗",
         "market_prob": 25.6,
         "market_rank": 1,
         "place_prob": 63.3,
         "fundamental_rank": 1,
         "odds": 3.2,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.6%，獨贏3.2）；基本面參考排名第1；近6仗0勝、1次入三甲（2/5/9/4/7/7）；9檔、負128磅、評分69，潘頓／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 7,
         "horse_name": "空中霸王",
         "market_prob": 20.0,
         "market_rank": 2,
         "place_prob": 54.3,
         "fundamental_rank": 6,
         "odds": 4.1,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（20.0%，獨贏4.1）；基本面參考排名第6；近2仗0勝、1次入三甲（3/7）；3檔、負124磅、評分65，奧璇璧／呂健威",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "閃電小子",
         "market_prob": 7.5,
         "market_rank": 3,
         "place_prob": 24.3,
         "fundamental_rank": 5,
         "odds": 11,
         "place_odds": 3.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（7.5%，獨贏11）；基本面參考排名第5；近6仗1勝、2次入三甲（9/6/9/6/1/2）；10檔、負126磅、評分67，艾兆禮／文家良",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "皮具英雄",
         "market_prob": 6.8,
         "market_rank": 4,
         "place_prob": 22.5,
         "fundamental_rank": 11,
         "odds": 12,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（6.8%，獨贏12）；基本面參考排名第11；近2仗0勝、0次入三甲（4/13）；4檔、負123磅、評分64，紀仁安／葉楚航；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率22%",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "風耀奪標",
         "market_prob": 5.9,
         "market_rank": 5,
         "place_prob": 19.5,
         "fundamental_rank": 2,
         "odds": 14,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（5.9%，獨贏14）；基本面參考排名第2；近3仗1勝、1次入三甲（1/8/7）；14檔、負135磅、評分76，奧爾民／徐雨石；爆冷訊號：基本面參考第2高過市場第5；入三甲概率19%",
         "risk": "14檔偏外，沙田要蝕位"
        }
       ],
       "summary": "早上→初步版：最大升幅係8號保羅萬友（+0.44個百分點）。獨贏池HK$569,058，彩池未過百萬（細池），郁動只作輕微參考，標籤已打折；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "一世美麗",
         "market_prob": 27.0,
         "market_rank": 1,
         "place_prob": 65.5,
         "fundamental_rank": 1,
         "odds": 3.0,
         "place_odds": 1.8,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.0%，獨贏3.0）；基本面參考排名第1；近6仗0勝、1次入三甲（2/5/9/4/7/7）；9檔、負128磅、評分69，潘頓／蔡約翰；落飛標籤退熱（參考點15:40至今-5.39個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "星辰千帥",
         "market_prob": 15.9,
         "market_rank": 2,
         "place_prob": 46.3,
         "fundamental_rank": 3,
         "odds": 5.1,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.9%，獨贏5.1）；基本面參考排名第3；近6仗3勝、4次入三甲（8/1/4/1/1/2）；11檔、負125磅、評分66，艾道拿／賀賢；落飛標籤中落飛（參考點15:40至今+10.50個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "空中霸王",
         "market_prob": 12.5,
         "market_rank": 3,
         "place_prob": 38.2,
         "fundamental_rank": 6,
         "odds": 6.5,
         "place_odds": 2.5,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.5%，獨贏6.5）；基本面參考排名第6；近2仗0勝、1次入三甲（3/7）；3檔、負124磅、評分65，奧璇璧／呂健威；落飛標籤退熱（參考點15:40至今-3.42個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "皮具英雄",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 26.4,
         "fundamental_rank": 11,
         "odds": 10,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第11；近2仗0勝、0次入三甲（4/13）；4檔、負123磅、評分64，紀仁安／葉楚航；落飛標籤無明顯變化（參考點15:40至今+0.00個百分點）；爆冷訊號：入三甲概率26%唔低",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 4,
         "horse_name": "閃電小子",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 24.2,
         "fundamental_rank": 5,
         "odds": 11,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第5；近6仗1勝、2次入三甲（9/6/9/6/1/2）；10檔、負126磅、評分67，艾兆禮／文家良；落飛標籤無明顯變化（參考點15:40至今+0.62個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T15:59+08:00，16:00發出，距開跑9分01秒）：市場頭5同初步版有變（初步版[1, 3, 4, 7, 11]→臨場[3, 4, 5, 7, 11]）（三甲主力3號、5號、7號，冷門備選11號、4號）。初步版至今最大升幅係5號星辰千帥（+12.18個百分點）；參考點（15:40）至今最大郁動係5號星辰千帥（+10.50個百分點，標籤中落飛）。3號一世美麗獨贏3.0、市場勝率27.0%，熱門主導。獨贏池HK$8,156,316；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同基線一致（15:51官方排位表程式核對14/14，15:59更易事項第8場「--」）。更易事項第8場「--」，無退出/後備/換騎師/裝備變更。",
       "data_as_of": "2026-12-20T15:59+08:00",
       "issued_at": "2026-12-20T16:00:58+08:00"
      }
     ],
     "race_info": "體操及劍擊1400米讓賽 1400米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 3,
      "winner_name": "一世美麗",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍3號一世美麗屬三甲主力（臨場排名第1、基本面參考第1、最終賠率2.2）；頭4名：3號一世美麗（三甲主力）、5號星辰千帥（三甲主力）、14號一馬當先（名單外）、13號事理（名單外），名單馬入頭4名共2匹。累計17場：三甲主力命中9場（52.9%，基線60.9%）、3+2覆蓋9場（52.9%，基線78.7%）、冷門備選0、落飛留意0、名單外8。基本面與市場配對log loss差總和+3.5277（17場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-1.975、修正門檻2.394、修正後p=0.1379，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計6勝對預期5.389勝（n=47）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 3號一世美麗；2: 5號星辰千帥；3: 14號一馬當先；4: 13號事理；5: 2號精英波；6: 1號風耀奪標；7: 7號空中霸王；8: 11號皮具英雄；9: 9號建測羣英；10: 4號閃電小子；11: 10號極速富存；12: 8號保羅萬友；13: 12號正本良心；14: 6號開心進駒",
      "note": "冠軍3號一世美麗（三甲主力、臨場第1、T-3獨贏3.0、最終2.2，獨贏派22.50）勝出；頭4名依次3號一世美麗（三甲主力）、5號星辰千帥（三甲主力）、14號一馬當先（名單外）、13號事理（名單外）；首選3號跑第1名，top1命中。臨場版log loss 1.3075、Brier 0.5962；初步版log loss 1.3613（冠軍初步排第1）；基本面參考log loss 1.7569、冠軍排第1。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：5號星辰千帥（中落飛，+10.50pp）跑第2名；10號極速富存（輕微受注，+1.09pp）跑第11名；4號閃電小子（無明顯變化，+0.62pp）跑第10名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[3, 4, 8, 13]實際1勝對T-3預期0.400勝（n=4）；最終市場log loss 1.0062 對臨場版 1.3075。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 1,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.307531,
      "logloss_correction": null,
      "logloss_market": 1.307531,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 3,
         "horse_name": "一世美麗",
         "rank": 1,
         "pos": 1,
         "win_div": 22.5,
         "pla_div": 13.5
        },
        {
         "horse_no": 5,
         "horse_name": "星辰千帥",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 38.5
        },
        {
         "horse_no": 7,
         "horse_name": "空中霸王",
         "rank": 3,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "皮具英雄",
         "rank": 4,
         "pos": 8,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 4,
         "horse_name": "閃電小子",
         "rank": 5,
         "pos": 10,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          3,
          5
         ],
         "names": [
          "一世美麗",
          "星辰千帥"
         ],
         "div": 145.5
        },
        {
         "type": "QPL",
         "horses": [
          3,
          5
         ],
         "names": [
          "一世美麗",
          "星辰千帥"
         ],
         "div": 55.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 22.5,
        "payout_pla": 52.0,
        "payout_total": 74.5,
        "net": -25.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 9,
     "start_time_hkt": "16:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "香港心",
         "market_prob": 18.9,
         "market_rank": 1,
         "place_prob": 51.4,
         "fundamental_rank": 5,
         "odds": 4.3,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.9%，獨贏4.3）；基本面參考排名第5；近1仗0勝、1次入三甲（3）；9檔、負125磅、評分66，潘頓／大衛希斯",
         "risk": "基本面參考只排第5，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "競駿戰神",
         "market_prob": 16.9,
         "market_rank": 2,
         "place_prob": 47.4,
         "fundamental_rank": 2,
         "odds": 4.8,
         "place_odds": 1.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.9%，獨贏4.8）；基本面參考排名第2；近2仗1勝、2次入三甲（3/1）；10檔、負131磅、評分72，霍宏聲／呂健威",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "手機錶能",
         "market_prob": 16.9,
         "market_rank": 3,
         "place_prob": 47.4,
         "fundamental_rank": 4,
         "odds": 4.8,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（16.9%，獨贏4.8）；基本面參考排名第4；近6仗2勝、4次入三甲（1/13/2/4/1/3）；4檔、負122磅、評分63，杜苑欣／文家良",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "同心同樂",
         "market_prob": 9.1,
         "market_rank": 4,
         "place_prob": 28.5,
         "fundamental_rank": 1,
         "odds": 8.9,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.1%，獨贏8.9）；基本面參考排名第1；近6仗1勝、2次入三甲（1/4/2/6/11/4）；2檔、負135磅、評分76，袁幸堯／游達榮；爆冷訊號：基本面參考第1高過市場第4；入三甲概率29%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 14,
         "horse_name": "絲王之王",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.7,
         "fundamental_rank": 9,
         "odds": 10,
         "place_odds": 4.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第9；近3仗0勝、0次入三甲（9/7/4）；8檔、負121磅、評分62，艾兆禮／蔡約翰；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "早上→初步版：最大升幅係14號絲王之王（+0.73個百分點）。獨贏池HK$580,859，彩池未過百萬（細池），郁動只作輕微參考，標籤已打折；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 12,
         "horse_name": "手機錶能",
         "market_prob": 23.4,
         "market_rank": 1,
         "place_prob": 61.2,
         "fundamental_rank": 4,
         "odds": 3.5,
         "place_odds": 1.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.4%，獨贏3.5）；基本面參考排名第4；近6仗2勝、4次入三甲（1/13/2/4/1/3）；4檔、負122磅、評分63，杜苑欣／文家良；落飛標籤輕微受注（參考點16:10至今+1.48個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "香港心",
         "market_prob": 20.5,
         "market_rank": 2,
         "place_prob": 56.2,
         "fundamental_rank": 5,
         "odds": 4.0,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（20.5%，獨贏4.0）；基本面參考排名第5；近1仗0勝、1次入三甲（3）；9檔、負125磅、評分66，潘頓／大衛希斯；落飛標籤無明顯變化（參考點16:10至今+0.20個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "競駿戰神",
         "market_prob": 16.1,
         "market_rank": 3,
         "place_prob": 47.4,
         "fundamental_rank": 2,
         "odds": 5.1,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（16.1%，獨贏5.1）；基本面參考排名第2；近2仗1勝、2次入三甲（3/1）；10檔、負131磅、評分72，霍宏聲／呂健威；落飛標籤無明顯變化（參考點16:10至今-1.20個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 14,
         "horse_name": "絲王之王",
         "market_prob": 10.4,
         "market_rank": 4,
         "place_prob": 33.2,
         "fundamental_rank": 9,
         "odds": 7.9,
         "place_odds": 3.1,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.4%，獨贏7.9）；基本面參考排名第9；近3仗0勝、0次入三甲（9/7/4）；8檔、負121磅、評分62，艾兆禮／蔡約翰；落飛標籤中落飛（參考點16:10至今+2.26個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率33%",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "同心同樂",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 27.2,
         "fundamental_rank": 1,
         "odds": 9.9,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.9）；基本面參考排名第1；近6仗1勝、2次入三甲（1/4/2/6/11/4）；2檔、負135磅、評分76，袁幸堯／游達榮；落飛標籤無明顯變化（參考點16:10至今-1.50個百分點）；爆冷訊號：基本面參考第1高過市場第5；入三甲概率27%",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T16:30+08:00，16:33發出，距開跑6分17秒）：市場頭5同初步版有變（初步版[5, 2, 12, 1, 14]→臨場[12, 5, 2, 14, 1]）（三甲主力12號、5號、2號，冷門備選14號、1號）。初步版至今最大升幅係12號手機錶能（+6.47個百分點）；參考點（16:10）至今最大郁動係14號絲王之王（+2.26個百分點，標籤中落飛）。12號手機錶能獨贏3.5、市場勝率23.4%，形勢混亂。獨贏池HK$8,775,821；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。更易事項第9場「--」（16:31核對），無退出/後備/換騎師/裝備變更；16:31官方排位表逐欄同基線一致（0差異）。12號手機錶能位置賠率頁面顯示1.0，照頁面原值記錄，排名以獨贏賠率計不受影響。",
       "data_as_of": "2026-12-20T16:30+08:00",
       "issued_at": "2026-12-20T16:33:42+08:00"
      }
     ],
     "race_info": "武術及空手道1400米讓賽 1400米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 5,
      "winner_name": "香港心",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍5號香港心屬三甲主力（臨場排名第2、基本面參考第5、最終賠率6.2）；頭4名：5號香港心（三甲主力）、6號文明戰士（名單外）、2號競駿戰神（三甲主力）、14號絲王之王（冷門備選），名單馬入頭4名共3匹。累計18場：三甲主力命中10場（55.6%，基線60.9%）、3+2覆蓋10場（55.6%，基線78.7%）、冷門備選0、落飛留意0、名單外8。基本面與市場配對log loss差總和+4.4297（18場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.315、原始z=-2.315、修正門檻2.394、修正後p=0.0606，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計6勝對預期5.866勝（n=50）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 5號香港心；2: 6號文明戰士；3: 2號競駿戰神；4: 14號絲王之王；5: 12號手機錶能；6: 7號三軍勇將；7: 1號同心同樂；8: 9號顯勝福星；9: 10號嵐鑽；10: 13號花花至承；11: 4號炎龍；12: 8號拔馬猴王；13: 11號爭氣；14: 3號踏雪飛馳",
      "note": "冠軍5號香港心（三甲主力、臨場第2、T-3獨贏4.0、最終6.2，獨贏派62.50）勝出；頭4名依次5號香港心（三甲主力）、6號文明戰士（名單外）、2號競駿戰神（三甲主力）、14號絲王之王（冷門備選）；首選12號跑第5名，top1未中。臨場版log loss 1.5862、Brier 0.7375；初步版log loss 1.6662（冠軍初步排第1）；基本面參考log loss 2.4883、冠軍排第5。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：14號絲王之王（中落飛，+2.26pp）跑第4名；12號手機錶能（輕微受注，+1.48pp）跑第5名；5號香港心（無明顯變化，+0.20pp）跑第1名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[1, 2, 12]實際0勝對T-3預期0.477勝（n=3）；最終市場log loss 2.0274 對臨場版 1.5862。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場「--」，無退出/後備/換騎師/裝備變更。無臨場更正觸發。",
      "rank_prelim": 1,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 1.586229,
      "logloss_correction": null,
      "logloss_market": 1.586229,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 12,
         "horse_name": "手機錶能",
         "rank": 1,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "香港心",
         "rank": 2,
         "pos": 1,
         "win_div": 62.5,
         "pla_div": 18.5
        },
        {
         "horse_no": 2,
         "horse_name": "競駿戰神",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 13.5
        },
        {
         "horse_no": 14,
         "horse_name": "絲王之王",
         "rank": 4,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "同心同樂",
         "rank": 5,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          2,
          5
         ],
         "names": [
          "競駿戰神",
          "香港心"
         ],
         "div": 40.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 62.5,
        "payout_pla": 32.0,
        "payout_total": 94.5,
        "net": -5.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 10,
     "start_time_hkt": "17:15",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "正本巨星",
         "market_prob": 25.3,
         "market_rank": 1,
         "place_prob": 62.5,
         "fundamental_rank": 5,
         "odds": 3.2,
         "place_odds": 1.2,
         "steam_label": "輕微郁動（細池）",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.3%，獨贏3.2）；基本面參考排名第5；近6仗2勝、3次入三甲（2/1/1/5/10/8）；9檔、負124磅、評分87，麥文堅／方嘉柏；早上至今市場概率升+3.45個百分點",
         "risk": "基本面參考只排第5，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "跨境寶馬",
         "market_prob": 15.0,
         "market_rank": 2,
         "place_prob": 43.6,
         "fundamental_rank": 9,
         "odds": 5.4,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.0%，獨贏5.4）；基本面參考排名第9；近6仗0勝、4次入三甲（2/2/4/2/3/5）；12檔、負118磅、評分81，艾兆禮／蔡約翰",
         "risk": "基本面參考只排第9，同市場睇法有分歧；12檔偏外，沙田要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 9,
         "horse_name": "小霸王",
         "market_prob": 11.5,
         "market_rank": 3,
         "place_prob": 35.4,
         "fundamental_rank": 10,
         "odds": 7.0,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.5%，獨贏7.0）；基本面參考排名第10；近6仗1勝、3次入三甲（3/6/6/8/1/2）；2檔、負122磅、評分85，潘頓／告東尼",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "致力之城",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 25.9,
         "fundamental_rank": 1,
         "odds": 10,
         "place_odds": 3.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第1；近6仗4勝、6次入三甲（1/1/2/1/1/2）；8檔、負132磅、評分95，艾道拿／大衛希斯；爆冷訊號：基本面參考第1高過市場第4；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "玩笑",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.9,
         "fundamental_rank": 8,
         "odds": 10,
         "place_odds": 3.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第8；近6仗1勝、2次入三甲（3/1/8/6/10/11）；1檔、負128磅、評分91，杜苑欣／伍鵬志；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "早上→初步版：最大升幅係7號正本巨星（+3.45個百分點）。獨贏池HK$564,583，彩池未過百萬（細池），郁動只作輕微參考，標籤已打折；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "正本巨星",
         "market_prob": 22.6,
         "market_rank": 1,
         "place_prob": 59.6,
         "fundamental_rank": 5,
         "odds": 3.6,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.6%，獨贏3.6）；基本面參考排名第5；近6仗2勝、3次入三甲（2/1/1/5/10/8）；9檔、負124磅、評分87，麥文堅／方嘉柏；落飛標籤無明顯變化（參考點16:49至今-1.99個百分點）",
         "risk": "基本面參考只排第5，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 9,
         "horse_name": "小霸王",
         "market_prob": 19.9,
         "market_rank": 2,
         "place_prob": 54.8,
         "fundamental_rank": 10,
         "odds": 4.1,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（19.9%，獨贏4.1）；基本面參考排名第10；近6仗1勝、3次入三甲（3/6/6/8/1/2）；2檔、負122磅、評分85，潘頓／告東尼；落飛標籤中落飛（參考點16:49至今+6.55個百分點）",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "跨境寶馬",
         "market_prob": 16.6,
         "market_rank": 3,
         "place_prob": 48.3,
         "fundamental_rank": 9,
         "odds": 4.9,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（16.6%，獨贏4.9）；基本面參考排名第9；近6仗0勝、4次入三甲（2/2/4/2/3/5）；12檔、負118磅、評分81，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點16:49至今+0.70個百分點）",
         "risk": "基本面參考只排第9，同市場睇法有分歧；12檔偏外，沙田C+3賽道要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "致力之城",
         "market_prob": 9.6,
         "market_rank": 4,
         "place_prob": 30.8,
         "fundamental_rank": 1,
         "odds": 8.5,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.6%，獨贏8.5）；基本面參考排名第1；近6仗4勝、6次入三甲（1/1/2/1/1/2）；8檔、負132磅、評分95，艾道拿／大衛希斯；落飛標籤無明顯變化（參考點16:49至今+0.25個百分點）；爆冷訊號：基本面參考第1高過市場第4；入三甲概率31%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "玩笑",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 24.5,
         "fundamental_rank": 8,
         "odds": 11,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第8；近6仗1勝、2次入三甲（3/1/8/6/10/11）；1檔、負128磅、評分91，杜苑欣／伍鵬志；落飛標籤無明顯變化（參考點16:49至今-0.72個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T17:05+08:00，17:07發出，距開跑7分13秒）：市場頭5名單同初步版相同（三甲主力7號、9號、12號，冷門備選2號、5號）。初步版至今最大升幅係9號小霸王（+8.32個百分點）；參考點（16:49）至今最大郁動係9號小霸王（+6.55個百分點，標籤中落飛）。7號正本巨星獨贏3.6、市場勝率22.6%。獨贏池HK$12,218,366；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同初步版一致（官方排位表程式核對12/12；同12月17日基線差異只係18/12已知1號換馬，初步版已反映）。更易事項第10場三項均為18/12已知事項（1號幸運有您退出、後備維港智能補上、黃寶妮策騎、負134磅），初步版已反映；無新退出/後備/換騎師/配備變更。第11場更易事項「--」。",
       "data_as_of": "2026-12-20T17:05+08:00",
       "issued_at": "2026-12-20T17:07:46+08:00"
      }
     ],
     "race_info": "網球及乒乓球1200米讓賽 1200米 第二班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 12,
      "winner_name": "跨境寶馬",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍12號跨境寶馬屬三甲主力（臨場排名第3、基本面參考第9、最終賠率2.5）；頭4名：12號跨境寶馬（三甲主力）、7號正本巨星（三甲主力）、5號玩笑（冷門備選）、3號興馳千里（名單外），名單馬入頭4名共3匹。累計19場：三甲主力命中11場（57.9%，基線60.9%）、3+2覆蓋11場（57.9%，基線78.7%）、冷門備選0、落飛留意0、名單外8。基本面與市場配對log loss差總和+5.6002（19場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.639、原始z=-2.639、修正門檻2.394、修正後p=0.0248，判定「未超出噪音（已計多重測試修正）」（z為負即基本面較差、方向同改善相反，未達+2.394改善門檻；配對差方向偏向市場，支持維持市場主導）。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計7勝對預期6.317勝（n=53）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 12號跨境寶馬；2: 7號正本巨星；3: 5號玩笑；4: 3號興馳千里；5: 11號晒冷；6: 1號維港智能；7: 8號綠族無限；8: 6號寶進；9: 9號小霸王；10: 2號致力之城；11: 4號扶搖勢勁；12: 10號輝煌精英",
      "note": "冠軍12號跨境寶馬（三甲主力、臨場第3、T-3獨贏4.9、最終2.5，獨贏派25.50）勝出；頭4名依次12號跨境寶馬（三甲主力）、7號正本巨星（三甲主力）、5號玩笑（冷門備選）、3號興馳千里（名單外）；首選7號正本巨星跑第2名，top1未中。臨場版log loss 1.7943、Brier 0.8102；初步版log loss 1.8993（冠軍初步排第2）；基本面參考log loss 2.9648、冠軍排第9。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：9號小霸王（中落飛，+6.55pp）跑第9名；12號跨境寶馬（無明顯變化，+0.70pp）跑第1名；11號晒冷（無明顯變化，+0.35pp）跑第5名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[3, 7, 12]實際1勝對T-3預期0.451勝（n=3）；冠軍12號尾段由臨場4.9急跌至最終2.5（17:12快照5.1，尾段資金喺最後3分鐘湧入），9號小霸王由4.1升至8.2跑第9名；最終市場log loss 1.1286 對臨場版 1.7943。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項本場三項均為18/12已知1號換馬，17:12重新整理無新增；16:43三項傳聞（8號流鼻血/喘鳴、12號騎師超磅1磅、9號重新釘甲）官方頁無記載，屬未核實。無臨場更正觸發。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.794311,
      "logloss_correction": null,
      "logloss_market": 1.794311,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 7,
         "horse_name": "正本巨星",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 11.5
        },
        {
         "horse_no": 9,
         "horse_name": "小霸王",
         "rank": 2,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "跨境寶馬",
         "rank": 3,
         "pos": 1,
         "win_div": 25.5,
         "pla_div": 13.0
        },
        {
         "horse_no": 2,
         "horse_name": "致力之城",
         "rank": 4,
         "pos": 10,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "玩笑",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 33.0
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          7,
          12
         ],
         "names": [
          "正本巨星",
          "跨境寶馬"
         ],
         "div": 36.0
        },
        {
         "type": "QPL",
         "horses": [
          7,
          12
         ],
         "names": [
          "正本巨星",
          "跨境寶馬"
         ],
         "div": 20.0
        },
        {
         "type": "QPL",
         "horses": [
          5,
          12
         ],
         "names": [
          "玩笑",
          "跨境寶馬"
         ],
         "div": 64.5
        },
        {
         "type": "QPL",
         "horses": [
          5,
          7
         ],
         "names": [
          "玩笑",
          "正本巨星"
         ],
         "div": 67.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 25.5,
        "payout_pla": 57.5,
        "payout_total": 83.0,
        "net": -17.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 11,
     "start_time_hkt": "17:50",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "嵐臣",
         "market_prob": 18.0,
         "market_rank": 1,
         "place_prob": 47.9,
         "fundamental_rank": 1,
         "odds": 4.5,
         "place_odds": 2.2,
         "steam_label": "輕微郁動（細池）",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.0%，獨贏4.5）；基本面參考排名第1；近6仗3勝、6次入三甲（1/2/1/1/3/2）；7檔、負134磅、評分81，潘頓／沈集成；早上至今市場概率升+1.10個百分點",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "堅先生",
         "market_prob": 12.3,
         "market_rank": 2,
         "place_prob": 35.5,
         "fundamental_rank": 2,
         "odds": 6.6,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.3%，獨贏6.6）；基本面參考排名第2；近6仗3勝、4次入三甲（4/2/1/1/6/1）；2檔、負135磅、評分82，田泰安／桂福特",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "千帆駒",
         "market_prob": 9.5,
         "market_rank": 3,
         "place_prob": 28.5,
         "fundamental_rank": 5,
         "odds": 8.5,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.5%，獨贏8.5）；基本面參考排名第5；近6仗0勝、3次入三甲（3/5/6/8/3/3）；8檔、負135磅、評分82，班德禮／蘇偉賢",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "友瑩亮",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 24.7,
         "fundamental_rank": 3,
         "odds": 10,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第3；近6仗1勝、4次入三甲（2/2/1/2/10/5）；13檔、負134磅、評分81，袁幸堯／伍鵬志；爆冷訊號：基本面參考第3高過市場第4；入三甲概率25%",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 14,
         "horse_name": "香港仔",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 24.7,
         "fundamental_rank": 9,
         "odds": 10,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第9；近6仗0勝、2次入三甲（3/4/7/2/9/6）；1檔、負115磅、評分60，潘明輝／羅富全；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率25%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "早上→初步版：最大升幅係12號榮利雙收（+4.24個百分點）。獨贏池HK$483,203，彩池未過百萬（細池），郁動只作輕微參考，標籤已打折；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，初步版最高只標中落飛/輕微受注，落飛留意臨場版先有完整數據。",
       "data_as_of": "2026-12-20T10:00+08:00",
       "issued_at": "2026-12-20T10:05:31+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "嵐臣",
         "market_prob": 26.4,
         "market_rank": 1,
         "place_prob": 64.4,
         "fundamental_rank": 1,
         "odds": 3.1,
         "place_odds": 1.7,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（26.4%，獨贏3.1）；基本面參考排名第1；近6仗3勝、6次入三甲（1/2/1/1/3/2）；7檔、負134磅、評分81，潘頓／沈集成；落飛標籤輕微受注（參考點17:10至今+1.54個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "堅先生",
         "market_prob": 15.2,
         "market_rank": 2,
         "place_prob": 44.4,
         "fundamental_rank": 2,
         "odds": 5.4,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.2%，獨贏5.4）；基本面參考排名第2；近6仗3勝、4次入三甲（4/2/1/1/6/1）；2檔、負135磅、評分82，田泰安／桂福特；落飛標籤無明顯變化（參考點17:10至今-0.33個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 14,
         "horse_name": "香港仔",
         "market_prob": 11.4,
         "market_rank": 3,
         "place_prob": 35.2,
         "fundamental_rank": 9,
         "odds": 7.2,
         "place_odds": 1.8,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.4%，獨贏7.2）；基本面參考排名第9；近6仗0勝、2次入三甲（3/4/7/2/9/6）；1檔、負115磅、評分60，潘明輝／羅富全；落飛標籤中落飛（參考點17:10至今+2.15個百分點）",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "千帆駒",
         "market_prob": 9.4,
         "market_rank": 4,
         "place_prob": 29.9,
         "fundamental_rank": 5,
         "odds": 8.7,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.4%，獨贏8.7）；基本面參考排名第5；近6仗0勝、3次入三甲（3/5/6/8/3/3）；8檔、負135磅、評分82，班德禮／蘇偉賢；落飛標籤無明顯變化（參考點17:10至今+0.58個百分點）；爆冷訊號：入三甲概率30%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "安都",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 26.4,
         "fundamental_rank": 4,
         "odds": 10,
         "place_odds": 4.1,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏10）；基本面參考排名第4；近6仗1勝、1次入三甲（7/7/5/9/11/1）；14檔、負131磅、評分78，麥文堅／蔡約翰；落飛標籤中落飛（參考點17:10至今+1.87個百分點）；爆冷訊號：基本面參考第4高過市場第5；入三甲概率26%唔低；落飛標籤中落飛",
         "risk": "14檔偏外，沙田C+3賽道要蝕位"
        }
       ],
       "summary": "臨場版（資料截至2026-12-20T17:36+08:00，17:37發出，距開跑12分22秒）：市場頭5同初步版有變（初步版[2, 3, 4, 5, 14]→臨場[2, 3, 5, 8, 14]）（三甲主力5號、3號、14號，冷門備選2號、8號）。初步版至今最大升幅係5號嵐臣（+8.42個百分點）；參考點（17:10）至今最大郁動係14號香港仔（+2.15個百分點，標籤中落飛）。5號嵐臣獨贏3.1、市場勝率26.4%。獨贏池HK$11,315,709；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：臨場官方排位表逐欄同初步版一致（官方排位表程式核對14/14）。更易事項第11場一項（20/12 17:27）：14號香港仔將負116磅（排位表列115磅，超磅1磅）；無退出/後備補上/換騎師/配備變更。14號屬初步版冷門備選，負磅變化唔屬臨場更正觸發（觸發只限已核實退出/換騎師），news_adj=0，名單按T-3市場排名定。",
       "data_as_of": "2026-12-20T17:36+08:00",
       "issued_at": "2026-12-20T17:37:37+08:00"
      }
     ],
     "race_info": "單車及電競1600米讓賽 1600米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 3,
      "winner_name": "堅先生",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍3號堅先生屬三甲主力（臨場排名第2、基本面參考第2、最終賠率5）；頭4名：3號堅先生（三甲主力）、8號安都（冷門備選）、14號香港仔（三甲主力）、2號千帆駒（冷門備選），名單馬入頭4名共4匹。累計20場：三甲主力命中12場（60.0%，基線60.9%）、3+2覆蓋12場（60.0%，基線78.7%）、冷門備選0、落飛留意0、名單外8。基本面與市場配對log loss差總和+5.7651（20場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.715、原始z=-2.715、修正門檻2.394、修正後p=0.0197，判定「未超出噪音（已計多重測試修正）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計7勝對預期6.391勝（n=55）。未達修正門檻，唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 3號堅先生；2: 8號安都；3: 14號香港仔；4: 2號千帆駒；5: 4號友瑩亮；6: 1號加利斯；7: 7號展長風；8: 13號錶之無敵；9: 11號魅力奔騰；10: 12號榮利雙收；11: 9號數一數二；12: 6號桃花開；13: 5號嵐臣；14: 10號飛馳九洲",
      "note": "冠軍3號堅先生（三甲主力、臨場第2、T-3獨贏5.4、最終5，獨贏派50.50）勝出；頭4名依次3號堅先生（三甲主力）、8號安都（冷門備選）、14號香港仔（三甲主力）、2號千帆駒（冷門備選）；首選5號嵐臣跑第13名，top1未中。臨場版log loss 1.8869、Brier 0.8305；初步版log loss 2.0990（冠軍初步排第2）；基本面參考log loss 2.0517、冠軍排第2。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口17:50開跑關閉）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：14號香港仔（中落飛，+2.15pp）跑第3名；8號安都（中落飛，+1.87pp）跑第2名；5號嵐臣（輕微受注，+1.54pp）跑第13名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[4, 12]實際0勝對T-3預期0.074勝（n=2）；冠軍3號尾段由臨場5.4至最終5；最終市場log loss 1.8182 對臨場版 1.8869。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第11場只有17:27一項（14號香港仔將負116磅，超磅1磅，臨場版已載），17:45重新整理無新增；無退出/後備補上/換騎師/配備變更。負磅變化唔屬臨場更正觸發。",
      "rank_prelim": 2,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.886853,
      "logloss_correction": null,
      "logloss_market": 1.886853,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 5,
         "horse_name": "嵐臣",
         "rank": 1,
         "pos": 13,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "堅先生",
         "rank": 2,
         "pos": 1,
         "win_div": 50.5,
         "pla_div": 19.5
        },
        {
         "horse_no": 14,
         "horse_name": "香港仔",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 32.0
        },
        {
         "horse_no": 2,
         "horse_name": "千帆駒",
         "rank": 4,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "安都",
         "rank": 5,
         "pos": 2,
         "win_div": null,
         "pla_div": 35.0
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          3,
          8
         ],
         "names": [
          "堅先生",
          "安都"
         ],
         "div": 346.0
        },
        {
         "type": "QPL",
         "horses": [
          3,
          8
         ],
         "names": [
          "堅先生",
          "安都"
         ],
         "div": 113.0
        },
        {
         "type": "QPL",
         "horses": [
          3,
          14
         ],
         "names": [
          "堅先生",
          "香港仔"
         ],
         "div": 91.5
        },
        {
         "type": "QPL",
         "horses": [
          8,
          14
         ],
         "names": [
          "安都",
          "香港仔"
         ],
         "div": 208.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 50.5,
        "payout_pla": 86.5,
        "payout_total": 137.0,
        "net": 37.0
       },
       "combo_data_missing": false
      }
     }
    }
   ],
   "summary": "2026-12-20（星期日）沙田日賽全日總結（框架 v1.2 市場主導 3+2，紙上分析，11場全覆盤，賽果逐場雙源核實門檻通過）：今日冠軍組別——三甲主力8場（R1 1號精算無雙（臨場第3）、R3 14號飛來霸（臨場第3）、R5 3號肯佩斯（臨場第2）、R6 11號飛馬精英（臨場第3）、R8 3號一世美麗（臨場第1）、R9 5號香港心（臨場第2）、R10 12號跨境寶馬（臨場第3）、R11 3號堅先生（臨場第2））、冷門備選0場、落飛留意0場、名單外3場（R2 10號勤德皆備（臨場第11）、R4 10號爆熱（臨場第9）、R7 14號越駿齊歡（臨場第9））；首選（市場頭名）1/11命中（R8 3號一世美麗）。今日三甲主力覆蓋8/11（72.7%，回測基線60.9%），3+2覆蓋同為8/11（72.7%，基線78.7%）；名單馬入頭3名共24匹次、入頭4名共29匹次（11場×頭4共44個位置入面佔29個）。累計20場（12-16九場+今日11場）：三甲主力12場（60.0%對基線60.9%）、冷門備選0、落飛留意0、名單外8；3+2覆蓋12/20（60.0%對基線78.7%，低過基線，20場細樣本，照實披露）；首選累計1/20。準確度：今日臨場版（T-3）log loss總和24.2471（平均2.2043），最終市場24.2432（平均2.2039），兩者幾乎打和；初步版24.6180（平均2.2380）；基本面參考27.3449（平均2.4859），今日明顯差過市場。累計20場：臨場版log loss總和45.9706（平均2.2985）、最終市場43.7626（平均2.1881）、基本面51.7357（平均2.5868）。方向評估（已計多重測試修正）：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕）；基本面與市場配對log loss差總和+5.7651（20場，基本面較差為正），基本面改善原始z=-2.715、修正門檻2.394、修正後p=0.0197，判定「未超出噪音（已計多重測試修正）」——z為負即基本面較差、方向同「改善」相反，未達+2.394改善門檻，支持維持市場主導，唔加權。落飛組別：強落飛全日0匹（賠率頁無逐匹投注額，強落飛門檻未可核實）；尾段中落飛以上組別累計7勝對T-3預期6.391勝（n=55），只記錄，唔構成改決策點證據。紙上ROI（每注$10、官方派彩；決策賠率用T-3臨場版，派彩用官方賽果頁）：累計20場首選獨贏-88.8%、三甲主力獨贏+17.0%、3+2名單獨贏-29.8%、三甲主力位置-7.9%、3+2名單位置-7.3%；全部係紙上量度，20場樣本遠未到200場深檢視門檻，唔作優勢聲稱。時間預算：11場臨場版margin（發出至開跑）——R1 395秒、R2 524秒、R3 551秒、R4 450秒、R5 325秒、R6 317秒、R7 306秒、R8 541秒、R9 377秒、R10 433秒、R11 742秒；最細306秒（R7），全日無一場低過60秒，全部達「至少2分鐘margin」目標，下一賽日維持T-8抓取、T-3前發出嘅預算。校準即時累計：20場、100匹名單馬（calibration_hkjc.py 已更新）。結構檢視結論：今日3+2覆蓋低過基線主要係冷門備選（市場第4/5名）連續20場0冠軍，屬細樣本波動範圍內嘅觀察，未達改方向證據門檻；要唔要改方向——唔改（證據未達修正門檻；改方向要達門檻加用戶批准，沉默唔等於批准）。深檢視喺200場或20個賽日先做。數據缺口：賠率頁全日無逐匹獨贏投注額，強落飛組別未可測（最高標中落飛）；第4場覆盤曾因racing.hkjc.com維護延遲，後已雙源通過補回；全日無臨場更正觸發（無已核實退出/換騎師影響名單馬匹）。"
  },
  {
   "date": "2026-12-23",
   "venue": "HV",
   "venue_zh": "跑馬地",
   "races": [
    {
     "race_no": 1,
     "start_time_hkt": "18:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 9,
         "horse_name": "銳一",
         "market_prob": 20.8,
         "market_rank": 1,
         "place_prob": 54.7,
         "fundamental_rank": 3,
         "odds": 3.9,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（20.8%，獨贏3.9）；基本面參考排名第3；近6仗0勝、3次入三甲（2/2/3/8/4/4）；12檔、負124磅、評分29，杜苑欣／甘敏斯",
         "risk": "12檔偏外，跑馬地要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "富裕君子",
         "market_prob": 16.2,
         "market_rank": 2,
         "place_prob": 45.8,
         "fundamental_rank": 1,
         "odds": 5.0,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.2%，獨贏5.0）；基本面參考排名第1；近6仗1勝、1次入三甲（9/7/13/5/8/1）；6檔、負134磅、評分39，麥文堅／方嘉柏",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "萬事勝利",
         "market_prob": 11.8,
         "market_rank": 3,
         "place_prob": 35.4,
         "fundamental_rank": 10,
         "odds": 6.9,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.8%，獨贏6.9）；基本面參考排名第10；近6仗0勝、0次入三甲（4/5/7/9/5/7）；10檔、負124磅、評分29，蔡明紹／告東尼",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "鑽得勝",
         "market_prob": 10.0,
         "market_rank": 4,
         "place_prob": 30.9,
         "fundamental_rank": 2,
         "odds": 8.1,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.0%，獨贏8.1）；基本面參考排名第2；近6仗1勝、2次入三甲（9/1/6/2/6/11）；2檔、負126磅、評分31，金誠剛／游達榮；爆冷訊號：基本面參考第2高過市場第4；入三甲概率31%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 12,
         "horse_name": "威威父子",
         "market_prob": 9.4,
         "market_rank": 5,
         "place_prob": 29.3,
         "fundamental_rank": 4,
         "odds": 8.6,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.4%，獨贏8.6）；基本面參考排名第4；近6仗0勝、2次入三甲（9/4/3/3/5/7）；8檔、負118磅、評分23，田泰安／巫偉傑；爆冷訊號：基本面參考第4高過市場第5；入三甲概率29%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$4,775,444、位置池HK$3,658,479，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 9,
         "horse_name": "銳一",
         "market_prob": 18.9,
         "market_rank": 1,
         "place_prob": 51.2,
         "fundamental_rank": 3,
         "odds": 4.3,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.9%，獨贏4.3）；基本面參考排名第3；近6仗0勝、3次入三甲（2/2/3/8/4/4）；12檔、負124磅、評分29，杜苑欣／甘敏斯；落飛標籤無明顯變化（參考點18:11至今-0.50個百分點）",
         "risk": "12檔偏外，跑馬地要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "富裕君子",
         "market_prob": 17.7,
         "market_rank": 2,
         "place_prob": 48.8,
         "fundamental_rank": 1,
         "odds": 4.6,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（17.7%，獨贏4.6）；基本面參考排名第1；近6仗1勝、1次入三甲（9/7/13/5/8/1）；6檔、負134磅、評分39，麥文堅／方嘉柏；落飛標籤無明顯變化（參考點18:11至今+0.69個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "鑽得勝",
         "market_prob": 11.3,
         "market_rank": 3,
         "place_prob": 34.2,
         "fundamental_rank": 2,
         "odds": 7.2,
         "place_odds": 1.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.3%，獨贏7.2）；基本面參考排名第2；近6仗1勝、2次入三甲（9/1/6/2/6/11）；2檔、負126磅、評分31，金誠剛／游達榮；落飛標籤無明顯變化（參考點18:11至今+0.28個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "萬事勝利",
         "market_prob": 11.1,
         "market_rank": 4,
         "place_prob": 33.8,
         "fundamental_rank": 10,
         "odds": 7.3,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.1%，獨贏7.3）；基本面參考排名第10；近6仗0勝、0次入三甲（4/5/7/9/5/7）；10檔、負124磅、評分29，蔡明紹／告東尼；落飛標籤無明顯變化（參考點18:11至今-0.34個百分點）；爆冷訊號：入三甲概率34%唔低",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 12,
         "horse_name": "威威父子",
         "market_prob": 10.0,
         "market_rank": 5,
         "place_prob": 30.9,
         "fundamental_rank": 4,
         "odds": 8.1,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.0%，獨贏8.1）；基本面參考排名第4；近6仗0勝、2次入三甲（9/4/3/3/5/7）；8檔、負118磅、評分23，田泰安／巫偉傑；落飛標籤無明顯變化（參考點18:11至今+0.22個百分點）；爆冷訊號：基本面參考第4高過市場第5；入三甲概率31%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至18:31，18:33發出，距開跑6分05秒）：市場頭5成員同初步版相同，但次序有變：6號鑽得勝由初步版第4升上第3入三甲主力，8號萬事勝利由第3跌至第4轉冷門備選（三甲主力9號、1號、6號，冷門備選8號、12號）。初步版至今最大升幅係1號富裕君子（+1.46個百分點）；參考點（18:11）至今最大郁動係1號富裕君子（+0.69個百分點，標籤無明顯變化）。9號銳一獨贏4.3、市場勝率18.9%。獨贏池HK$9,633,836、位置池HK$8,600,738；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：官方排位表臨場逐欄同基線及初步版一致（程式核對12/12）。更易事項（18:32讀取）：第1-9場全部「--」，無退出/後備補上/騎師更換/配備更換/負磅更改。",
       "data_as_of": "2026-12-23T18:31+08:00",
       "issued_at": "2026-12-23T18:33:54+08:00"
      }
     ],
     "race_info": "水星讓賽 1650米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 11,
      "winner_name": "精算特殊",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍11號精算特殊屬名單外（臨場排名第7、基本面參考第12、最終賠率12.1）；頭4名：11號精算特殊（名單外）、8號萬事勝利（冷門備選）、1號富裕君子（三甲主力）、4號良駒好友（名單外），名單馬入頭4名共2匹。累計21場：三甲主力命中12場（57.1%，基線60.9%）、3+2覆蓋12場（57.1%，基線78.7%）、冷門備選0、落飛留意0、名單外9。基本面與市場配對log loss差總和+6.2066（21場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.919、原始z=-2.919、修正門檻2.394、修正後p=0.0105，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計7勝對預期6.504勝（n=56）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 11號精算特殊；2: 8號萬事勝利；3: 1號富裕君子；4: 4號良駒好友；5: 9號銳一；6: 5號駿美一生；7: 12號威威父子；8: 10號駟跑得；9: 3號暴風一族；10: 7號多彩多姿；11: 6號鑽得勝；12: 2號榮耀盛甲",
      "note": "冠軍11號精算特殊（名單外、臨場第7、T-3獨贏15、最終12.1，獨贏派121.50）勝出；頭4名依次11號精算特殊（名單外）、8號萬事勝利（冷門備選）、1號富裕君子（三甲主力）、4號良駒好友（名單外）；首選9號銳一跑第5名，top1未中。臨場版log loss 2.9140、Brier 1.0086；初步版log loss 2.8477（冠軍初步排第8）；基本面參考log loss 3.3555、冠軍排第12。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口18:40開跑關閉）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：1號富裕君子（無明顯變化，+0.69pp）跑第3名；11號精算特殊（無明顯變化，+0.33pp）跑第1名；6號鑽得勝（無明顯變化，+0.28pp）跑第11名；強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[6]實際0勝對T-3預期0.113勝（n=1）；冠軍11號尾段由臨場15至最終12.1；最終市場log loss 2.6932 對臨場版 2.9140。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第1-9場全部「--」，無退出/後備補上/換騎師/配備變更/負磅更改。",
      "rank_prelim": 8,
      "rank_live": 7,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.914042,
      "logloss_correction": null,
      "logloss_market": 2.914042,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 9,
         "horse_name": "銳一",
         "rank": 1,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "富裕君子",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 24.0
        },
        {
         "horse_no": 6,
         "horse_name": "鑽得勝",
         "rank": 3,
         "pos": 11,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "萬事勝利",
         "rank": 4,
         "pos": 2,
         "win_div": null,
         "pla_div": 25.5
        },
        {
         "horse_no": 12,
         "horse_name": "威威父子",
         "rank": 5,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          1,
          8
         ],
         "names": [
          "富裕君子",
          "萬事勝利"
         ],
         "div": 110.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 49.5,
        "payout_total": 49.5,
        "net": -50.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 2,
     "start_time_hkt": "19:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "北斗福星",
         "market_prob": 22.7,
         "market_rank": 1,
         "place_prob": 57.5,
         "fundamental_rank": 2,
         "odds": 3.6,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.7%，獨贏3.6）；基本面參考排名第2；近6仗0勝、2次入三甲（9/6/5/3/8/3）；1檔、負135磅、評分58，麥文堅／方嘉柏",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "總統輝煌",
         "market_prob": 12.0,
         "market_rank": 2,
         "place_prob": 35.8,
         "fundamental_rank": 7,
         "odds": 6.8,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.0%，獨贏6.8）；基本面參考排名第7；近6仗0勝、1次入三甲（5/3/14/12/10/11）；2檔、負119磅、評分42，杜苑欣／沈集成",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "頑童",
         "market_prob": 10.2,
         "market_rank": 3,
         "place_prob": 31.2,
         "fundamental_rank": 1,
         "odds": 8.0,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.2%，獨贏8.0）；基本面參考排名第1；近6仗1勝、4次入三甲（3/4/1/2/3/5）；4檔、負125磅、評分48，楊明綸／鄭俊偉",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "飛躍星伴",
         "market_prob": 8.6,
         "market_rank": 4,
         "place_prob": 26.8,
         "fundamental_rank": 9,
         "odds": 9.5,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.6%，獨贏9.5）；基本面參考排名第9；近6仗1勝、1次入三甲（5/10/7/11/1/6）；3檔、負123磅、評分46，班德禮／大衛希斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "愛心萬里",
         "market_prob": 8.4,
         "market_rank": 5,
         "place_prob": 26.3,
         "fundamental_rank": 4,
         "odds": 9.7,
         "place_odds": 3.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.4%，獨贏9.7）；基本面參考排名第4；近6仗1勝、1次入三甲（1/8/4/12/11/7）；7檔、負120磅、評分43，巴度／姚本輝；爆冷訊號：基本面參考第4高過市場第5；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$2,893,165、位置池HK$2,210,593，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "北斗福星",
         "market_prob": 25.2,
         "market_rank": 1,
         "place_prob": 62.2,
         "fundamental_rank": 2,
         "odds": 3.2,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.2%，獨贏3.2）；基本面參考排名第2；近6仗0勝、2次入三甲（9/6/5/3/8/3）；1檔、負135磅、評分58，麥文堅／方嘉柏；落飛標籤無明顯變化（參考點18:40至今-1.91個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 7,
         "horse_name": "頑童",
         "market_prob": 15.2,
         "market_rank": 2,
         "place_prob": 44.1,
         "fundamental_rank": 1,
         "odds": 5.3,
         "place_odds": 1.8,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.2%，獨贏5.3）；基本面參考排名第1；近6仗1勝、4次入三甲（3/4/1/2/3/5）；4檔、負125磅、評分48，楊明綸／鄭俊偉；落飛標籤中落飛（參考點18:40至今+4.78個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "總統輝煌",
         "market_prob": 9.6,
         "market_rank": 3,
         "place_prob": 30.1,
         "fundamental_rank": 7,
         "odds": 8.4,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.6%，獨贏8.4）；基本面參考排名第7；近6仗0勝、1次入三甲（5/3/14/12/10/11）；2檔、負119磅、評分42，杜苑欣／沈集成；落飛標籤無明顯變化（參考點18:40至今-1.69個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "飛躍星伴",
         "market_prob": 8.1,
         "market_rank": 4,
         "place_prob": 25.8,
         "fundamental_rank": 9,
         "odds": 10,
         "place_odds": 3.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.1%，獨贏10）；基本面參考排名第9；近6仗1勝、1次入三甲（5/10/7/11/1/6）；3檔、負123磅、評分46，班德禮／大衛希斯；落飛標籤無明顯變化（參考點18:40至今-0.07個百分點）；爆冷訊號：入三甲概率26%唔低",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "愛心萬里",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.8,
         "fundamental_rank": 4,
         "odds": 10,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第4；近6仗1勝、1次入三甲（1/8/4/12/11/7）；7檔、負120磅、評分43，巴度／姚本輝；落飛標籤無明顯變化（參考點18:40至今-0.07個百分點）；爆冷訊號：基本面參考第4高過市場第5；入三甲概率26%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至19:02，19:03發出，距開跑6分24秒）：市場頭5名單同初步版相同（三甲主力1號、7號、12號，冷門備選9號、11號）。初步版至今最大升幅係7號頑童（+4.98個百分點）；參考點（18:40）至今最大郁動係7號頑童（+4.78個百分點，標籤中落飛）。1號北斗福星獨贏3.2、市場勝率25.2%。獨贏池HK$8,852,325、位置池HK$9,116,123；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名同基線及初步版一致（程式核對12/12），更易事項頁無變更，檔位/負磅/騎師/練馬師/評分沿基線逐欄核對初步版一致。更易事項：第1-9場全部「--」，無退出/後備補上/騎師更換/配備更換/負磅更改（19:03核實）。賠率並列：10.0倍9號、11號（排名4/5）。",
       "data_as_of": "2026-12-23T19:02+08:00",
       "issued_at": "2026-12-23T19:03:35+08:00"
      }
     ],
     "race_info": "金星讓賽 1650米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 12,
      "winner_name": "總統輝煌",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍12號總統輝煌屬三甲主力（臨場排名第3、基本面參考第7、最終賠率10.6）；頭4名：12號總統輝煌（三甲主力）、2號三寶進財（名單外）、1號北斗福星（三甲主力）、7號頑童（三甲主力），名單馬入頭4名共3匹。累計22場：三甲主力命中13場（59.1%，基線60.9%）、3+2覆蓋13場（59.1%，基線78.7%）、冷門備選0、落飛留意0、名單外9。基本面與市場配對log loss差總和+6.5673（22場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.091、原始z=-3.091、修正門檻2.394、修正後p=0.0060，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計7勝對預期6.652勝（n=58）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 12號總統輝煌；2: 2號三寶進財；3: 1號北斗福星；4: 7號頑童；5: 11號愛心萬里；6: 4號劍飛聲；7: 9號飛躍星伴；8: 3號本領非凡；9: 10號玄宇宙；10: 6號加州熱浪；11: 5號鋁神；12: 8號龍騰盛世",
      "note": "冠軍12號總統輝煌（三甲主力、臨場第3、T-3獨贏8.4、最終10.6，獨贏派106.00）勝出；頭4名依次12號總統輝煌（三甲主力）、2號三寶進財（名單外）、1號北斗福星（三甲主力）、7號頑童（三甲主力）；首選1號北斗福星跑第3名，top1未中。臨場版log loss 2.3449、Brier 0.9353；初步版log loss 2.1190（冠軍初步排第2）；基本面參考log loss 2.7057、冠軍排第7。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口19:10開跑關閉）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：7號頑童（中落飛，+4.78pp）跑第4名；4號劍飛聲（無明顯變化，+0.18pp）跑第6名；2號三寶進財（無明顯變化，-0.04pp）跑第2名。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[6, 11]實際0勝對T-3預期0.148勝（n=2）；冠軍12號尾段由臨場8.4至最終10.6；最終市場log loss 2.5659 對臨場版 2.3449。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第1-9場全部「--」，無退出/後備補上/換騎師/配備變更/負磅更改。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.34495,
      "logloss_correction": null,
      "logloss_market": 2.34495,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "北斗福星",
         "rank": 1,
         "pos": 3,
         "win_div": null,
         "pla_div": 14.5
        },
        {
         "horse_no": 7,
         "horse_name": "頑童",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "總統輝煌",
         "rank": 3,
         "pos": 1,
         "win_div": 106.0,
         "pla_div": 29.5
        },
        {
         "horse_no": 9,
         "horse_name": "飛躍星伴",
         "rank": 4,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "愛心萬里",
         "rank": 5,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          1,
          12
         ],
         "names": [
          "北斗福星",
          "總統輝煌"
         ],
         "div": 64.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 106.0,
        "payout_pla": 44.0,
        "payout_total": 150.0,
        "net": 50.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 3,
     "start_time_hkt": "19:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 12,
         "horse_name": "捷威",
         "market_prob": 25.5,
         "market_rank": 1,
         "place_prob": 64.0,
         "fundamental_rank": 5,
         "odds": 3.2,
         "place_odds": 1.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.5%，獨贏3.2）；基本面參考排名第5；近6仗1勝、5次入三甲（3/2/2/9/1/2）；6檔、負116磅、評分60，杜苑欣／姚本輝",
         "risk": "基本面參考只排第5，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "好實力",
         "market_prob": 16.3,
         "market_rank": 2,
         "place_prob": 47.7,
         "fundamental_rank": 1,
         "odds": 5.0,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.3%，獨贏5.0）；基本面參考排名第1；近6仗0勝、4次入三甲（3/6/4/2/3/3）；1檔、負131磅、評分75，紀仁安／呂健威",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 10,
         "horse_name": "幸運威龍",
         "market_prob": 15.7,
         "market_rank": 3,
         "place_prob": 46.3,
         "fundamental_rank": 2,
         "odds": 5.2,
         "place_odds": 1.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.7%，獨贏5.2）；基本面參考排名第2；近6仗2勝、4次入三甲（1/1/6/7/2/2）；4檔、負117磅、評分61，潘明輝／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "安帝",
         "market_prob": 10.0,
         "market_rank": 4,
         "place_prob": 31.9,
         "fundamental_rank": 3,
         "odds": 8.2,
         "place_odds": 3.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.0%，獨贏8.2）；基本面參考排名第3；近6仗1勝、3次入三甲（9/8/2/9/1/3）；3檔、負130磅、評分74，麥文堅／蔡約翰；爆冷訊號：基本面參考第3高過市場第4；入三甲概率32%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "豐辰",
         "market_prob": 9.5,
         "market_rank": 5,
         "place_prob": 30.6,
         "fundamental_rank": 10,
         "odds": 8.6,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.5%，獨贏8.6）；基本面參考排名第10；近6仗0勝、0次入三甲（6/10/9/8/6/4）；2檔、負120磅、評分64，田泰安／徐雨石；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率31%",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$2,571,514、位置池HK$1,744,028，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 12,
         "horse_name": "捷威",
         "market_prob": 26.4,
         "market_rank": 1,
         "place_prob": 65.1,
         "fundamental_rank": 5,
         "odds": 3.1,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（26.4%，獨贏3.1）；基本面參考排名第5；近6仗1勝、5次入三甲（3/2/2/9/1/2）；6檔、負116磅、評分60，杜苑欣／姚本輝；落飛標籤無明顯變化（參考點19:10至今-1.78個百分點）",
         "risk": "基本面參考只排第5，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "好實力",
         "market_prob": 14.4,
         "market_rank": 2,
         "place_prob": 43.1,
         "fundamental_rank": 1,
         "odds": 5.7,
         "place_odds": 1.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.4%，獨贏5.7）；基本面參考排名第1；近6仗0勝、4次入三甲（3/6/4/2/3/3）；1檔、負131磅、評分75，紀仁安／呂健威；落飛標籤無明顯變化（參考點19:10至今-0.78個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 10,
         "horse_name": "幸運威龍",
         "market_prob": 14.4,
         "market_rank": 3,
         "place_prob": 43.1,
         "fundamental_rank": 2,
         "odds": 5.7,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（14.4%，獨贏5.7）；基本面參考排名第2；近6仗2勝、4次入三甲（1/1/6/7/2/2）；4檔、負117磅、評分61，潘明輝／羅富全；落飛標籤無明顯變化（參考點19:10至今-1.06個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "安帝",
         "market_prob": 11.2,
         "market_rank": 4,
         "place_prob": 35.2,
         "fundamental_rank": 3,
         "odds": 7.3,
         "place_odds": 2.5,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.2%，獨贏7.3）；基本面參考排名第3；近6仗1勝、3次入三甲（9/8/2/9/1/3）；3檔、負130磅、評分74，麥文堅／蔡約翰；落飛標籤中落飛（參考點19:10至今+1.92個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率35%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "豐辰",
         "market_prob": 9.0,
         "market_rank": 5,
         "place_prob": 29.1,
         "fundamental_rank": 10,
         "odds": 9.1,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.0%，獨贏9.1）；基本面參考排名第10；近6仗0勝、0次入三甲（6/10/9/8/6/4）；2檔、負120磅、評分64，田泰安／徐雨石；落飛標籤無明顯變化（參考點19:10至今+0.01個百分點）；爆冷訊號：入三甲概率29%唔低",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至19:32，19:33發出，距開跑6分46秒）：市場頭5名單同初步版相同（三甲主力12號、2號、10號，冷門備選3號、7號）。初步版至今最大升幅係5號川河耀駒（+1.75個百分點）；參考點（19:10）至今最大郁動係3號安帝（+1.92個百分點，標籤中落飛）。12號捷威獨贏3.1、市場勝率26.4%。獨贏池HK$10,104,547、位置池HK$8,227,741；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：官方排位表逐欄核對基線及初步版（程式核對12/12），唯一差異係9號財富非凡負磅117→119磅（更易事項19:20公佈，已採用119）；騎師減磅標示（黃智弘-3、袁幸堯-7）已剔除後核對姓名一致。更易事項（19:32核實）：第3場9號財富非凡將負119磅（23/12 19:20公佈；排位表及賠率頁仍顯示117，以更易事項為準）；其餘第1,2,4-9場全部「--」，無退出/後備補上/騎師更換/配備更換。負磅更改非退出/換騎，唔觸發臨場更正。賠率並列：5.7倍2號、10號（排名2/3）；21.0倍8號、11號（排名8/9）。",
       "data_as_of": "2026-12-23T19:32+08:00",
       "issued_at": "2026-12-23T19:33:13+08:00"
      }
     ],
     "race_info": "火星讓賽 2200米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "好實力",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍2號好實力屬三甲主力（臨場排名第2、基本面參考第1、最終賠率5.4）；頭4名：2號好實力（三甲主力）、12號捷威（三甲主力）、1號展雄志（名單外）、10號幸運威龍（三甲主力），名單馬入頭4名共3匹。累計23場：三甲主力命中14場（60.9%，基線60.9%）、3+2覆蓋14場（60.9%，基線78.7%）、冷門備選0、落飛留意0、名單外9。基本面與市場配對log loss差總和+6.2892（23場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.859、原始z=-2.859、修正門檻2.394、修正後p=0.0127，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計7勝對預期6.796勝（n=59）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 2號好實力；2: 12號捷威；3: 1號展雄志；4: 10號幸運威龍；5: 3號安帝；6: 6號驥跑得；7: 7號豐辰；8: 4號駿夢飛凡；9: 11號縱橫天地；10: 8號年年友福；11: 5號川河耀駒；12: 9號財富非凡",
      "note": "冠軍2號好實力（三甲主力、臨場第2、T-3獨贏5.7、最終5.4，獨贏派54.00）勝出；頭4名依次2號好實力（三甲主力）、12號捷威（三甲主力）、1號展雄志（名單外）、10號幸運威龍（三甲主力）；首選12號捷威跑第2名，top1未中。臨場版log loss 1.9410、Brier 0.8545；初步版log loss 1.8125（冠軍初步排第2）；基本面參考log loss 1.6628、冠軍排第1。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；負磅更改唔觸發更正；更正窗口19:40開跑關閉）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：3號安帝（中落飛，+1.92pp）跑第5名；8號年年友福（輕微受注，+1.08pp）跑第10名；1號展雄志（輕微受注，+0.81pp）跑第3名。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[10]實際0勝對T-3預期0.144勝（n=1）；冠軍2號尾段由臨場5.7至最終5.4；最終市場log loss 1.8864 對臨場版 1.9410。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第3場9號財富非凡負119磅（19:20公佈），其餘場次「--」，無退出/後備補上/換騎師。",
      "rank_prelim": 2,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.940981,
      "logloss_correction": null,
      "logloss_market": 1.940981,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 12,
         "horse_name": "捷威",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 13.5
        },
        {
         "horse_no": 2,
         "horse_name": "好實力",
         "rank": 2,
         "pos": 1,
         "win_div": 54.0,
         "pla_div": 17.5
        },
        {
         "horse_no": 10,
         "horse_name": "幸運威龍",
         "rank": 3,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "安帝",
         "rank": 4,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 7,
         "horse_name": "豐辰",
         "rank": 5,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          2,
          12
         ],
         "names": [
          "好實力",
          "捷威"
         ],
         "div": 77.5
        },
        {
         "type": "QPL",
         "horses": [
          2,
          12
         ],
         "names": [
          "好實力",
          "捷威"
         ],
         "div": 31.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 54.0,
        "payout_pla": 31.0,
        "payout_total": 85.0,
        "net": -15.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 4,
     "start_time_hkt": "20:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "正本無敵",
         "market_prob": 22.1,
         "market_rank": 1,
         "place_prob": 58.0,
         "fundamental_rank": 5,
         "odds": 4.4,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "三甲主力：市場排名第1（22.1%，獨贏4.4）；基本面參考排名第5；近績欄空白（初出/未有往績顯示），基本面資料較少；2檔、負127磅、評分52，奧爾民／丁冠豪",
         "risk": "基本面參考只排第5，同市場睇法有分歧；往績資料少，信心受限"
        },
        {
         "rank": 2,
         "horse_no": 9,
         "horse_name": "天寶威威",
         "market_prob": 18.0,
         "market_rank": 2,
         "place_prob": 50.5,
         "fundamental_rank": 3,
         "odds": 5.4,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.0%，獨贏5.4）；基本面參考排名第3；近6仗0勝、2次入三甲（2/12/6/2/13/9）；1檔、負120磅、評分45，巴度／徐雨石",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "醒先生",
         "market_prob": 13.1,
         "market_rank": 3,
         "place_prob": 39.6,
         "fundamental_rank": 6,
         "odds": 7.4,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.1%，獨贏7.4）；基本面參考排名第6；近2仗0勝、0次入三甲（7/4）；8檔、負126磅、評分51，麥文堅／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "朗日雪峰",
         "market_prob": 12.0,
         "market_rank": 4,
         "place_prob": 36.8,
         "fundamental_rank": 1,
         "odds": 8.1,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.0%，獨贏8.1）；基本面參考排名第1；近6仗1勝、2次入三甲（6/2/1/11/10/11）；7檔、負117磅、評分42，田泰安／方嘉柏；爆冷訊號：基本面參考第1高過市場第4；入三甲概率37%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "首飾悟空",
         "market_prob": 8.8,
         "market_rank": 5,
         "place_prob": 28.2,
         "fundamental_rank": 2,
         "odds": 11,
         "place_odds": 3.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.8%，獨贏11）；基本面參考排名第2；近6仗0勝、2次入三甲（12/4/10/3/2/5）；4檔、負135磅、評分60，艾道拿／蔡約翰；爆冷訊號：基本面參考第2高過市場第5；入三甲概率28%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,884,036、位置池HK$1,280,586，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 9,
         "horse_name": "天寶威威",
         "market_prob": 25.6,
         "market_rank": 1,
         "place_prob": 64.7,
         "fundamental_rank": 3,
         "odds": 3.2,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.6%，獨贏3.2）；基本面參考排名第3；近6仗0勝、2次入三甲（2/12/6/2/13/9）；1檔、負120磅、評分45，巴度／徐雨石；落飛標籤無明顯變化（參考點19:35至今-1.60個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "醒先生",
         "market_prob": 19.1,
         "market_rank": 2,
         "place_prob": 53.8,
         "fundamental_rank": 6,
         "odds": 4.3,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（19.1%，獨贏4.3）；基本面參考排名第6；近2仗0勝、0次入三甲（7/4）；8檔、負126磅、評分51，麥文堅／姚本輝；落飛標籤無明顯變化（參考點19:35至今+0.08個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "首飾悟空",
         "market_prob": 13.4,
         "market_rank": 3,
         "place_prob": 41.4,
         "fundamental_rank": 2,
         "odds": 6.1,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.4%，獨贏6.1）；基本面參考排名第2；近6仗0勝、2次入三甲（12/4/10/3/2/5）；4檔、負135磅、評分60，艾道拿／蔡約翰；落飛標籤中落飛（參考點19:35至今+2.25個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 12,
         "horse_name": "快樂共濟",
         "market_prob": 10.9,
         "market_rank": 4,
         "place_prob": 34.9,
         "fundamental_rank": 4,
         "odds": 7.5,
         "place_odds": 1.7,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.9%，獨贏7.5）；基本面參考排名第4；近6仗0勝、2次入三甲（3/5/9/8/10/3）；9檔、負118磅、評分41，希威森／呂健威；落飛標籤中落飛（參考點19:35至今+1.96個百分點）；爆冷訊號：入三甲概率35%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "朗日雪峰",
         "market_prob": 9.4,
         "market_rank": 5,
         "place_prob": 30.7,
         "fundamental_rank": 1,
         "odds": 8.7,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.4%，獨贏8.7）；基本面參考排名第1；近6仗1勝、2次入三甲（6/2/1/11/10/11）；7檔、負117磅、評分42，田泰安／方嘉柏；落飛標籤無明顯變化（參考點19:35至今-0.53個百分點）；爆冷訊號：基本面參考第1高過市場第5；入三甲概率31%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至20:00，20:01發出，距開跑8分28秒）：市場頭5同初步版有變（初步版[1, 5, 6, 9, 11]→臨場[1, 6, 9, 11, 12]）（三甲主力9號、6號、1號，冷門備選12號、11號）。初步版至今最大升幅係9號天寶威威（+7.60個百分點）；參考點（19:35）至今最大郁動係1號首飾悟空（+2.25個百分點，標籤中落飛）。9號天寶威威獨贏3.2、市場勝率25.6%。獨贏池HK$8,720,744、位置池HK$7,577,866；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁檔位/負磅/騎師/練馬師/馬名逐欄程式核對基線及初步版（12/12），唯一差異係12號快樂共濟負磅116→118磅（更易事項19:51公佈，已採用118）；評分/配備跟基線，騎師減磅標示剔除後核對姓名一致。更易事項（20:00核實）：第4場12號快樂共濟將負118磅（23/12 19:51公佈；賠率頁仍顯示116，以更易事項為準）；第5-9場全部「--」，無退出/後備補上/騎師更換/配備更換。負磅更改非退出/換騎，唔觸發臨場更正。",
       "data_as_of": "2026-12-23T20:00+08:00",
       "issued_at": "2026-12-23T20:01:31+08:00"
      }
     ],
     "race_info": "木星讓賽 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 9,
      "winner_name": "天寶威威",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍9號天寶威威屬三甲主力（臨場排名第1、基本面參考第3、最終賠率2.3）；頭4名：9號天寶威威（三甲主力）、1號首飾悟空（三甲主力）、6號醒先生（三甲主力）、4號紅愛舍（名單外），名單馬入頭4名共3匹。累計24場：三甲主力命中15場（62.5%，基線60.9%）、3+2覆蓋15場（62.5%，基線78.7%）、冷門備選0、落飛留意0、名單外9。基本面與市場配對log loss差總和+7.0533（24場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.133、原始z=-3.133、修正門檻2.394、修正後p=0.0052，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8勝對預期7.256勝（n=62）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 9號天寶威威；2: 1號首飾悟空；3: 6號醒先生；4: 4號紅愛舍；5: 11號朗日雪峰；6: 10號士登；7: 8號鸚姿威鵡；8: 12號快樂共濟；9: 3號戀愛最火；10: 2號遨遊飛翔；11: 7號睿麗人生；12: 5號正本無敵",
      "note": "冠軍9號天寶威威（三甲主力、臨場第1、T-3獨贏3.2、最終2.3，獨贏派23.00）勝出；頭4名依次9號天寶威威（三甲主力）、1號首飾悟空（三甲主力）、6號醒先生（三甲主力）、4號紅愛舍（名單外）；首選9號天寶威威跑第1名，top1命中。臨場版log loss 1.3619、Brier 0.6378；初步版log loss 1.7139（冠軍初步排第2）；基本面參考log loss 2.1260、冠軍排第3。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；負磅更改唔觸發更正；更正窗口20:10開跑關閉）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：1號首飾悟空（中落飛，+2.25pp）跑第2名；12號快樂共濟（中落飛，+1.96pp）跑第8名；10號士登（無明顯變化，+0.16pp）跑第6名。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[9, 11, 12]實際1勝對T-3預期0.460勝（n=3）；冠軍9號尾段由臨場3.2至最終2.3；最終市場log loss 1.0309 對臨場版 1.3619。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第4場12號快樂共濟負118磅（19:51公佈），其餘場次「--」，無退出/後備補上/換騎師。",
      "rank_prelim": 2,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.361879,
      "logloss_correction": null,
      "logloss_market": 1.361879,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 9,
         "horse_name": "天寶威威",
         "rank": 1,
         "pos": 1,
         "win_div": 23.0,
         "pla_div": 12.5
        },
        {
         "horse_no": 6,
         "horse_name": "醒先生",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 25.0
        },
        {
         "horse_no": 1,
         "horse_name": "首飾悟空",
         "rank": 3,
         "pos": 2,
         "win_div": null,
         "pla_div": 25.0
        },
        {
         "horse_no": 12,
         "horse_name": "快樂共濟",
         "rank": 4,
         "pos": 8,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "朗日雪峰",
         "rank": 5,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          1,
          9
         ],
         "names": [
          "首飾悟空",
          "天寶威威"
         ],
         "div": 113.5
        },
        {
         "type": "QPL",
         "horses": [
          1,
          9
         ],
         "names": [
          "首飾悟空",
          "天寶威威"
         ],
         "div": 45.5
        },
        {
         "type": "QPL",
         "horses": [
          6,
          9
         ],
         "names": [
          "醒先生",
          "天寶威威"
         ],
         "div": 42.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          6
         ],
         "names": [
          "首飾悟空",
          "醒先生"
         ],
         "div": 103.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 23.0,
        "payout_pla": 62.5,
        "payout_total": 85.5,
        "net": -14.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 5,
     "start_time_hkt": "20:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "傲視同群",
         "market_prob": 15.5,
         "market_rank": 1,
         "place_prob": 43.3,
         "fundamental_rank": 5,
         "odds": 5.9,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（15.5%，獨贏5.9）；基本面參考排名第5；近6仗0勝、1次入三甲（7/10/11/10/8/2）；1檔、負133磅、評分58，奧爾民／文家良",
         "risk": "基本面參考只排第5，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 8,
         "horse_name": "奮鬥輝煌",
         "market_prob": 13.7,
         "market_rank": 2,
         "place_prob": 39.1,
         "fundamental_rank": 7,
         "odds": 6.7,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.7%，獨贏6.7）；基本面參考排名第7；近6仗0勝、1次入三甲（5/2/9/5/4/4）；11檔、負120磅、評分45，田泰安／游達榮",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 11,
         "horse_name": "得意佳作",
         "market_prob": 11.0,
         "market_rank": 3,
         "place_prob": 32.7,
         "fundamental_rank": 6,
         "odds": 8.3,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.0%，獨贏8.3）；基本面參考排名第6；近6仗0勝、3次入三甲（8/3/3/10/3/10）；12檔、負117磅、評分42，杜苑欣／姚本輝",
         "risk": "12檔偏外，跑馬地要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "威力非凡",
         "market_prob": 10.2,
         "market_rank": 4,
         "place_prob": 30.5,
         "fundamental_rank": 8,
         "odds": 9.0,
         "place_odds": 3.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.2%，獨贏9.0）；基本面參考排名第8；近6仗1勝、2次入三甲（6/3/13/10/12/1）；7檔、負119磅、評分44，潘明輝／賀賢；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率31%",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "銳逸",
         "market_prob": 9.8,
         "market_rank": 5,
         "place_prob": 29.7,
         "fundamental_rank": 9,
         "odds": 9.3,
         "place_odds": 3.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.8%，獨贏9.3）；基本面參考排名第9；近3仗0勝、0次入三甲（13/10/9）；6檔、負122磅、評分47，班德禮／大衛希斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率30%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,618,206、位置池HK$1,133,964，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "有情有義",
         "market_prob": 18.5,
         "market_rank": 1,
         "place_prob": 50.1,
         "fundamental_rank": 4,
         "odds": 4.4,
         "place_odds": 1.9,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.5%，獨贏4.4）；基本面參考排名第4；近6仗0勝、1次入三甲（7/5/2/5/5/12）；5檔、負123磅、評分48，麥文堅／方嘉柏；落飛標籤輕微受注（參考點20:10至今+1.04個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "步風雷",
         "market_prob": 16.9,
         "market_rank": 2,
         "place_prob": 47.1,
         "fundamental_rank": 3,
         "odds": 4.8,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.9%，獨贏4.8）；基本面參考排名第3；近6仗0勝、2次入三甲（2/10/3/6/8/13）；4檔、負122磅、評分47，袁幸堯／伍鵬志；落飛標籤無明顯變化（參考點20:10至今+0.23個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "部族高手",
         "market_prob": 14.2,
         "market_rank": 3,
         "place_prob": 41.2,
         "fundamental_rank": 1,
         "odds": 5.7,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（14.2%，獨贏5.7）；基本面參考排名第1；近6仗1勝、3次入三甲（3/3/1/8/6/10）；9檔、負135磅、評分60，黎應揚／廖康銘；落飛標籤無明顯變化（參考點20:10至今+0.67個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "奮鬥輝煌",
         "market_prob": 8.5,
         "market_rank": 4,
         "place_prob": 26.7,
         "fundamental_rank": 7,
         "odds": 9.5,
         "place_odds": 3.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.5%，獨贏9.5）；基本面參考排名第7；近6仗0勝、1次入三甲（5/2/9/5/4/4）；11檔、負120磅、評分45，田泰安／游達榮；落飛標籤無明顯變化（參考點20:10至今+0.54個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "傲視同群",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.4,
         "fundamental_rank": 5,
         "odds": 11,
         "place_odds": 4.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第5；近6仗0勝、1次入三甲（7/10/11/10/8/2）；1檔、負133磅、評分58，奧爾民／文家良；落飛標籤無明顯變化（參考點20:10至今-0.63個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至20:31，20:33發出，距開跑6分44秒）：市場頭5同初步版有變（初步版[2, 7, 8, 9, 11]→臨場[1, 2, 5, 6, 8]）（三甲主力5號、6號、1號，冷門備選8號、2號）。初步版至今最大升幅係6號步風雷（+12.34個百分點）；參考點（20:10）至今最大郁動係3號上浦福旺（+1.04個百分點，標籤輕微受注）。5號有情有義獨贏4.4、市場勝率18.5%。獨贏池HK$7,349,089、位置池HK$7,486,321；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁檔位/負磅/騎師/練馬師/馬名逐欄程式核對基線及初步版（12/12）全部一致；評分/配備跟基線，騎師減磅標示剔除後核對姓名一致。更易事項（20:32核實）：第5-9場全部「--」，無退出/後備補上/騎師更換/配備更換/負磅更改。賠率並列：11.0倍2號、11號（排名5/6，跨3+2邊界）。",
       "data_as_of": "2026-12-23T20:31+08:00",
       "issued_at": "2026-12-23T20:33:15+08:00"
      }
     ],
     "race_info": "金星讓賽 1650米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 6,
      "winner_name": "步風雷",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍6號步風雷屬三甲主力（臨場排名第2、基本面參考第3、最終賠率5.7）；頭4名：6號步風雷（三甲主力）、5號有情有義（三甲主力）、10號巴閉仔（名單外）、2號傲視同群（冷門備選），名單馬入頭4名共3匹。累計25場：三甲主力命中16場（64.0%，基線60.9%）、3+2覆蓋16場（64.0%，基線78.7%）、冷門備選0、落飛留意0、名單外9。基本面與市場配對log loss差總和+7.4963（25場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.325、原始z=-3.325、修正門檻2.394、修正後p=0.0027，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8勝對預期7.723勝（n=66）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 6號步風雷；2: 5號有情有義；3: 10號巴閉仔；4: 2號傲視同群；5: 8號奮鬥輝煌；6: 3號上浦福旺；7: 1號部族高手；8: 9號威力非凡；9: 7號銳逸；10: 12號文采風流；11: 4號御登；12: 11號得意佳作",
      "note": "冠軍6號步風雷（三甲主力、臨場第2、T-3獨贏4.8、最終5.7，獨贏派57.00）勝出；頭4名依次6號步風雷（三甲主力）、5號有情有義（三甲主力）、10號巴閉仔（名單外）、2號傲視同群（冷門備選）；首選5號有情有義跑第2名，top1未命中。臨場版log loss 1.7768、Brier 0.7768；初步版log loss 3.0842（冠軍初步排第10）；基本面參考log loss 2.2198、冠軍排第3。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口20:40開跑關閉）。賽果經雙源核實門檻（bet.hkjc.com + racing.hkjc.com 程式核對全過）先入帳；首讀馬名同基線不吻合已作廢並覆核頁首。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：3號上浦福旺（輕微受注，+1.04pp）跑第6名；5號有情有義（輕微受注，+1.04pp）跑第2名；1號部族高手（無明顯變化，+0.67pp）跑第7名。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[1, 5, 8, 10]實際0勝對T-3預期0.467勝（n=4）；冠軍6號尾段由臨場4.8至最終5.7；最終市場log loss 1.9369 對臨場版 1.7768。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第5-9場全部「--」（20:32及約20:50核實），無退出/後備補上/換騎師/配備更改。",
      "rank_prelim": 10,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.776845,
      "logloss_correction": null,
      "logloss_market": 1.776845,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 5,
         "horse_name": "有情有義",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 15.5
        },
        {
         "horse_no": 6,
         "horse_name": "步風雷",
         "rank": 2,
         "pos": 1,
         "win_div": 57.0,
         "pla_div": 20.0
        },
        {
         "horse_no": 1,
         "horse_name": "部族高手",
         "rank": 3,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "奮鬥輝煌",
         "rank": 4,
         "pos": 5,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "傲視同群",
         "rank": 5,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          5,
          6
         ],
         "names": [
          "有情有義",
          "步風雷"
         ],
         "div": 125.0
        },
        {
         "type": "QPL",
         "horses": [
          5,
          6
         ],
         "names": [
          "有情有義",
          "步風雷"
         ],
         "div": 47.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 57.0,
        "payout_pla": 35.5,
        "payout_total": 92.5,
        "net": -7.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 6,
     "start_time_hkt": "21:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "莊家班",
         "market_prob": 24.7,
         "market_rank": 1,
         "place_prob": 61.3,
         "fundamental_rank": 2,
         "odds": 3.3,
         "place_odds": 1.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.7%，獨贏3.3）；基本面參考排名第2；近6仗1勝、2次入三甲（1/2/7/8/6/5）；3檔、負130磅、評分54，麥文堅／沈集成",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 9,
         "horse_name": "奇異歡星",
         "market_prob": 12.9,
         "market_rank": 2,
         "place_prob": 38.6,
         "fundamental_rank": 11,
         "odds": 6.3,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.9%，獨贏6.3）；基本面參考排名第11；近6仗0勝、1次入三甲（6/8/9/4/5/3）；6檔、負120磅、評分44，紀仁安／方嘉柏",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "安康萬里",
         "market_prob": 11.5,
         "market_rank": 3,
         "place_prob": 34.9,
         "fundamental_rank": 4,
         "odds": 7.1,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.5%，獨贏7.1）；基本面參考排名第4；近6仗0勝、1次入三甲（3/5/9/10/9/13）；5檔、負134磅、評分58，霍宏聲／呂健威",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "飛輪霸",
         "market_prob": 8.6,
         "market_rank": 4,
         "place_prob": 27.1,
         "fundamental_rank": 5,
         "odds": 9.5,
         "place_odds": 3.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.6%，獨贏9.5）；基本面參考排名第5；近6仗0勝、0次入三甲（4/8/6/10/4/7）；11檔、負125磅、評分49，希威森／姚本輝；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "鋼鐵安防",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.4,
         "fundamental_rank": 9,
         "odds": 9.8,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.8）；基本面參考排名第9；近6仗0勝、2次入三甲（10/3/9/2/10/10）；4檔、負123磅、評分47，楊明綸／徐雨石；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,457,771、位置池HK$1,056,801，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "莊家班",
         "market_prob": 28.0,
         "market_rank": 1,
         "place_prob": 67.4,
         "fundamental_rank": 2,
         "odds": 2.9,
         "place_odds": 1.4,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（28.0%，獨贏2.9）；基本面參考排名第2；近6仗1勝、2次入三甲（1/2/7/8/6/5）；3檔、負130磅、評分54，麥文堅／沈集成；落飛標籤輕微受注（參考點20:35至今+1.02個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "安康萬里",
         "market_prob": 15.9,
         "market_rank": 2,
         "place_prob": 46.9,
         "fundamental_rank": 4,
         "odds": 5.1,
         "place_odds": 2.0,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.9%，獨贏5.1）；基本面參考排名第4；近6仗0勝、1次入三甲（3/5/9/10/9/13）；5檔、負134磅、評分58，霍宏聲／呂健威；落飛標籤中落飛（參考點20:35至今+4.02個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 9,
         "horse_name": "奇異歡星",
         "market_prob": 12.9,
         "market_rank": 3,
         "place_prob": 39.7,
         "fundamental_rank": 11,
         "odds": 6.3,
         "place_odds": 2.8,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.9%，獨贏6.3）；基本面參考排名第11；近6仗0勝、1次入三甲（6/8/9/4/5/3）；6檔、負120磅、評分44，紀仁安／方嘉柏；落飛標籤退熱（參考點20:35至今-2.10個百分點）",
         "risk": "基本面參考只排第11，同市場睇法有分歧；參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "飛輪霸",
         "market_prob": 7.4,
         "market_rank": 4,
         "place_prob": 24.5,
         "fundamental_rank": 5,
         "odds": 11,
         "place_odds": 3.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（7.4%，獨贏11）；基本面參考排名第5；近6仗0勝、0次入三甲（4/8/6/10/4/7）；11檔、負125磅、評分49，希威森／姚本輝；落飛標籤無明顯變化（參考點20:35至今-0.71個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "鋼鐵安防",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 24.5,
         "fundamental_rank": 9,
         "odds": 11,
         "place_odds": 3.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第9；近6仗0勝、2次入三甲（10/3/9/2/10/10）；4檔、負123磅、評分47，楊明綸／徐雨石；落飛標籤無明顯變化（參考點20:35至今+0.64個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至21:01，21:02發出，距開跑7分06秒）：市場頭5名單同初步版相同（三甲主力3號、2號、9號，冷門備選6號、8號）。初步版至今最大升幅係2號安康萬里（+4.45個百分點）；參考點（20:35）至今最大郁動係2號安康萬里（+4.02個百分點，標籤中落飛）。3號莊家班獨贏2.9、市場勝率28.0%。獨贏池HK$9,674,688、位置池HK$8,890,596；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁檔位/負磅/騎師/練馬師/馬名逐欄程式核對基線及初步版（12/12）全部一致；評分/配備跟基線，騎師減磅標示剔除後核對姓名一致。更易事項（21:02核實）：第6-9場全部「--」，無退出/後備補上/騎師更換/配備更換/負磅更改。賠率並列：11.0倍6號、8號（排名4/5）。",
       "data_as_of": "2026-12-23T21:01+08:00",
       "issued_at": "2026-12-23T21:02:53+08:00"
      }
     ],
     "race_info": "木星讓賽 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 8,
      "winner_name": "鋼鐵安防",
      "winner_group": "longshot2",
      "winner_group_label": "冷門備選",
      "structural": "冠軍8號鋼鐵安防屬冷門備選（臨場排名第5、基本面參考第9、最終賠率18.6），係冷門備選組別首次命中；頭4名：8號鋼鐵安防（冷門備選）、1號非凡時刻（名單外）、3號莊家班（三甲主力）、7號有你有我（名單外），名單馬入頭4名共2匹。累計26場：三甲主力命中16場（61.5%，基線60.9%）、3+2覆蓋17場（65.4%，基線78.7%）、冷門備選1、落飛留意0、名單外9。基本面與市場配對log loss差總和+7.9474（26場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.520、原始z=-3.520、修正門檻2.394、修正後p=0.0013，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8勝對預期7.981勝（n=70）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 8號鋼鐵安防；2: 1號非凡時刻；3: 3號莊家班；4: 7號有你有我；5: 10號燊輝之星；6: 9號奇異歡星；7: 2號安康萬里；8: 5號勝於藍；9: 6號飛輪霸；10: 12號共同享樂；11: 11號同喜；12: 4號逐夢想",
      "note": "冠軍8號鋼鐵安防（冷門備選、臨場第5、T-3獨贏11、最終18.6，獨贏派186.00）勝出；頭4名依次8號鋼鐵安防（冷門備選）、1號非凡時刻（名單外）、3號莊家班（三甲主力）、7號有你有我（名單外）；首選3號莊家班跑第3名，top1未命中。臨場版log loss 2.6066、Brier 0.9979；初步版log loss 2.4882（冠軍初步排第5）；基本面參考log loss 3.0578、冠軍排第9。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口21:10開跑關閉）。賽果經雙源核實門檻先入帳：21:22 tick因localresults仍標預計派彩且只顯示頭4名而擋住，21:28重讀預計標示消失、名次齊全、雙源派彩一致先通過。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：2號安康萬里（中落飛，+4.02pp）跑第7名；3號莊家班（輕微受注，+1.02pp）跑第3名；8號鋼鐵安防（無明顯變化，+0.64pp）跑第1名。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[5, 9, 11, 12]實際0勝對T-3預期0.258勝（n=4）；冠軍8號尾段由臨場11至最終18.6；最終市場log loss 3.1305 對臨場版 2.6066。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第7-9場全部「--」（21:22及21:28核實），無退出/後備補上/換騎師/配備更改。",
      "rank_prelim": 5,
      "rank_live": 5,
      "rank_correction": null,
      "rank_market": 5,
      "logloss_live": 2.606586,
      "logloss_correction": null,
      "logloss_market": 2.606586,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 3,
         "horse_name": "莊家班",
         "rank": 1,
         "pos": 3,
         "win_div": null,
         "pla_div": 17.5
        },
        {
         "horse_no": 2,
         "horse_name": "安康萬里",
         "rank": 2,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "奇異歡星",
         "rank": 3,
         "pos": 6,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "飛輪霸",
         "rank": 4,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "鋼鐵安防",
         "rank": 5,
         "pos": 1,
         "win_div": 186.0,
         "pla_div": 46.5
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          3,
          8
         ],
         "names": [
          "莊家班",
          "鋼鐵安防"
         ],
         "div": 104.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 186.0,
        "payout_pla": 64.0,
        "payout_total": 250.0,
        "net": 150.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 7,
     "start_time_hkt": "21:45",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "唯美動人",
         "market_prob": 21.9,
         "market_rank": 1,
         "place_prob": 56.4,
         "fundamental_rank": 6,
         "odds": 3.8,
         "place_odds": 1.5,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "三甲主力：市場排名第1（21.9%，獨贏3.8）；基本面參考排名第6；近績欄空白（初出/未有往績顯示），基本面資料較少；2檔、負120磅、評分65，潘明輝／蔡約翰",
         "risk": "基本面參考只排第6，同市場睇法有分歧；往績資料少，信心受限"
        },
        {
         "rank": 2,
         "horse_no": 7,
         "horse_name": "烈焰光芒",
         "market_prob": 13.2,
         "market_rank": 2,
         "place_prob": 38.8,
         "fundamental_rank": 4,
         "odds": 6.3,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.2%，獨贏6.3）；基本面參考排名第4；近6仗2勝、4次入三甲（7/2/1/1/5/3）；4檔、負119磅、評分64，杜苑欣／韋達",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "乘數表",
         "market_prob": 12.6,
         "market_rank": 3,
         "place_prob": 37.4,
         "fundamental_rank": 7,
         "odds": 6.6,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.6%，獨贏6.6）；基本面參考排名第7；近6仗0勝、0次入三甲（11/8/4/5/5/6）；9檔、負124磅、評分69，麥文堅／羅富全",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "藍美驕陽",
         "market_prob": 9.3,
         "market_rank": 4,
         "place_prob": 29.0,
         "fundamental_rank": 5,
         "odds": 8.9,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第4（9.3%，獨贏8.9）；基本面參考排名第5；近績欄空白（初出/未有往績顯示），基本面資料較少；8檔、負128磅、評分73，艾道拿／伍鵬志；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率29%",
         "risk": "往績資料少，信心受限"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "喵喵怪",
         "market_prob": 8.8,
         "market_rank": 5,
         "place_prob": 27.6,
         "fundamental_rank": 2,
         "odds": 9.4,
         "place_odds": 2.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.8%，獨贏9.4）；基本面參考排名第2；近6仗1勝、4次入三甲（3/3/7/1/2/6）；1檔、負118磅、評分63，蔡明紹／巫偉傑；爆冷訊號：基本面參考第2高過市場第5；入三甲概率28%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,129,874、位置池HK$727,724，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 10,
         "horse_name": "明德輝煌",
         "market_prob": 27.2,
         "market_rank": 1,
         "place_prob": 67.2,
         "fundamental_rank": 1,
         "odds": 3.0,
         "place_odds": 1.4,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.2%，獨贏3.0）；基本面參考排名第1；近6仗1勝、5次入三甲（3/1/2/2/2/4）；7檔、負118磅、評分63，袁幸堯／姚本輝；落飛標籤輕微受注（參考點21:17至今+0.86個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 7,
         "horse_name": "烈焰光芒",
         "market_prob": 19.5,
         "market_rank": 2,
         "place_prob": 54.9,
         "fundamental_rank": 4,
         "odds": 4.2,
         "place_odds": 1.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（19.5%，獨贏4.2）；基本面參考排名第4；近6仗2勝、4次入三甲（7/2/1/1/5/3）；4檔、負119磅、評分64，杜苑欣／韋達；落飛標籤中落飛（參考點21:17至今+3.73個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "喵喵怪",
         "market_prob": 13.4,
         "market_rank": 3,
         "place_prob": 41.6,
         "fundamental_rank": 2,
         "odds": 6.1,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.4%，獨贏6.1）；基本面參考排名第2；近6仗1勝、4次入三甲（3/3/7/1/2/6）；1檔、負118磅、評分63，蔡明紹／巫偉傑；落飛標籤無明顯變化（參考點21:17至今+0.62個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "勇敢巨星",
         "market_prob": 9.2,
         "market_rank": 4,
         "place_prob": 30.2,
         "fundamental_rank": 3,
         "odds": 8.9,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.2%，獨贏8.9）；基本面參考排名第3；近6仗0勝、0次入三甲（8/10/12/9/11/8）；6檔、負132磅、評分77，何澤堯／呂健威；落飛標籤無明顯變化（參考點21:17至今-0.33個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率30%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "乘數表",
         "market_prob": 8.6,
         "market_rank": 5,
         "place_prob": 28.5,
         "fundamental_rank": 7,
         "odds": 9.5,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.6%，獨贏9.5）；基本面參考排名第7；近6仗0勝、0次入三甲（11/8/4/5/5/6）；9檔、負124磅、評分69，麥文堅／羅富全；落飛標籤無明顯變化（參考點21:17至今-0.01個百分點）；爆冷訊號：入三甲概率29%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至21:36，21:37發出，距開跑7分16秒）：市場頭5同初步版有變（初步版[2, 3, 6, 7, 8]→臨場[1, 3, 7, 8, 10]）（三甲主力10號、7號、8號，冷門備選1號、3號）。初步版至今最大升幅係10號明德輝煌（+19.69個百分點）；參考點（21:17）至今最大郁動係7號烈焰光芒（+3.73個百分點，標籤中落飛）。10號明德輝煌獨贏3.0、市場勝率27.2%。獨贏池HK$12,084,637、位置池HK$9,906,798；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名（12/12）程式核對基線及初步版全部一致；檔位/負磅/評分/騎師/練馬師/配備跟今早核實基線，更易事項頁無變更。更易事項頁（21:37核實）：2026-12-23跑馬地第7/8/9場全部「--」，無退出/換騎師/後備補上。",
       "data_as_of": "2026-12-23T21:36+08:00",
       "issued_at": "2026-12-23T21:37:43+08:00"
      }
     ],
     "race_info": "土星讓賽 1200米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 10,
      "winner_name": "明德輝煌",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍10號明德輝煌屬三甲主力（臨場排名第1、基本面參考第1、最終賠率3.8），首選命中；頭4名：10號明德輝煌（三甲主力）、8號喵喵怪（三甲主力）、7號烈焰光芒（三甲主力）、5號快活英雄（名單外），名單馬包辦頭3名（入頭4名共3匹）。累計27場：三甲主力命中17場（63.0%，基線60.9%）、3+2覆蓋18場（66.7%，基線78.7%）、冷門備選1、落飛留意0、名單外9。基本面與市場配對log loss差總和+8.3574（27場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.700、原始z=-3.700、修正門檻2.394、修正後p=0.0006，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8勝對預期8.368勝（n=73）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 10號明德輝煌；2: 8號喵喵怪；3: 7號烈焰光芒；4: 5號快活英雄；5: 4號家樂龍駒；6: 11號從化之星；7: 3號乘數表；8: 6號唯美動人；9: 1號勇敢巨星；10: 12號高速婆婆；11: 9號北地烈馬；12: 2號藍美驕陽",
      "note": "冠軍10號明德輝煌（三甲主力、臨場第1、T-3獨贏3.0、最終3.8，獨贏派38.00）勝出；頭4名依次10號明德輝煌（三甲主力）、8號喵喵怪（三甲主力）、7號烈焰光芒（三甲主力）、5號快活英雄（名單外）；首選10號明德輝煌跑第1名，top1命中；三甲主力包辦頭3名。臨場版log loss 1.3005、Brier 0.6096；初步版log loss 2.5837（冠軍初步排第7）；基本面參考log loss 1.7105、冠軍排第1。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口21:45開跑關閉）。賽果經雙源核實門檻先入帳：21:47雙源未公佈、21:52 bet.hkjc.com未公佈而localresults仍標預計派彩，兩輪均擋住；21:57重讀雙源齊全、預計標示消失、派彩一致先通過。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：7號烈焰光芒（中落飛，+3.73pp）跑第3名；10號明德輝煌（輕微受注，+0.86pp）跑第1名；8號喵喵怪（無明顯變化，+0.62pp）跑第2名。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[6, 7, 8]實際0勝對T-3預期0.387勝（n=3）；冠軍10號尾段由臨場3.0至最終3.8；最終市場log loss 1.5376 對臨場版 1.3005。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第8-9場全部「--」（21:57核實），無退出/後備補上/換騎師/配備更改。",
      "rank_prelim": 7,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.300509,
      "logloss_correction": null,
      "logloss_market": 1.300509,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 10,
         "horse_name": "明德輝煌",
         "rank": 1,
         "pos": 1,
         "win_div": 38.0,
         "pla_div": 14.5
        },
        {
         "horse_no": 7,
         "horse_name": "烈焰光芒",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 17.5
        },
        {
         "horse_no": 8,
         "horse_name": "喵喵怪",
         "rank": 3,
         "pos": 2,
         "win_div": null,
         "pla_div": 16.5
        },
        {
         "horse_no": 1,
         "horse_name": "勇敢巨星",
         "rank": 4,
         "pos": 9,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "乘數表",
         "rank": 5,
         "pos": 7,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          8,
          10
         ],
         "names": [
          "喵喵怪",
          "明德輝煌"
         ],
         "div": 81.5
        },
        {
         "type": "QPL",
         "horses": [
          8,
          10
         ],
         "names": [
          "喵喵怪",
          "明德輝煌"
         ],
         "div": 31.5
        },
        {
         "type": "QPL",
         "horses": [
          7,
          10
         ],
         "names": [
          "烈焰光芒",
          "明德輝煌"
         ],
         "div": 32.5
        },
        {
         "type": "QPL",
         "horses": [
          7,
          8
         ],
         "names": [
          "烈焰光芒",
          "喵喵怪"
         ],
         "div": 33.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 38.0,
        "payout_pla": 48.5,
        "payout_total": 86.5,
        "net": -13.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 8,
     "start_time_hkt": "22:15",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "粵港資駒",
         "market_prob": 22.8,
         "market_rank": 1,
         "place_prob": 59.0,
         "fundamental_rank": 4,
         "odds": 3.6,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.8%，獨贏3.6）；基本面參考排名第4；近6仗0勝、2次入三甲（4/2/5/7/8/2）；1檔、負127磅、評分71，霍宏聲／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 4,
         "horse_name": "利高八斗",
         "market_prob": 19.1,
         "market_rank": 2,
         "place_prob": 52.5,
         "fundamental_rank": 2,
         "odds": 4.3,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（19.1%，獨贏4.3）；基本面參考排名第2；近6仗1勝、4次入三甲（2/4/7/1/2/2）；3檔、負122磅、評分66，紀仁安／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "價值傳承",
         "market_prob": 10.8,
         "market_rank": 3,
         "place_prob": 33.6,
         "fundamental_rank": 9,
         "odds": 7.6,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.8%，獨贏7.6）；基本面參考排名第9；近6仗0勝、1次入三甲（3/6/5/8/6/4）；10檔、負118磅、評分62，田泰安／葉楚航",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "假面勇士",
         "market_prob": 10.4,
         "market_rank": 4,
         "place_prob": 32.5,
         "fundamental_rank": 3,
         "odds": 7.9,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.4%，獨贏7.9）；基本面參考排名第3；近3仗0勝、2次入三甲（8/3/3）；9檔、負120磅、評分64，巴度／甘敏斯；爆冷訊號：基本面參考第3高過市場第4；入三甲概率32%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "武明",
         "market_prob": 8.7,
         "market_rank": 5,
         "place_prob": 27.9,
         "fundamental_rank": 6,
         "odds": 9.4,
         "place_odds": 3.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.7%，獨贏9.4）；基本面參考排名第6；近2仗0勝、0次入三甲（7/14）；5檔、負123磅、評分67，何澤堯／伍鵬志；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率28%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$993,186、位置池HK$618,133，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "利高八斗",
         "market_prob": 27.2,
         "market_rank": 1,
         "place_prob": 68.8,
         "fundamental_rank": 2,
         "odds": 3.0,
         "place_odds": 1.1,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.2%，獨贏3.0）；基本面參考排名第2；近6仗1勝、4次入三甲（2/4/7/1/2/2）；3檔、負122磅、評分66，紀仁安／姚本輝；落飛標籤中落飛（參考點21:40至今+5.80個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "粵港資駒",
         "market_prob": 25.5,
         "market_rank": 2,
         "place_prob": 66.5,
         "fundamental_rank": 4,
         "odds": 3.2,
         "place_odds": 1.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（25.5%，獨贏3.2）；基本面參考排名第4；近6仗0勝、2次入三甲（4/2/5/7/8/2）；1檔、負127磅、評分71，霍宏聲／游達榮；落飛標籤中落飛（參考點21:40至今+2.91個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 9,
         "horse_name": "假面勇士",
         "market_prob": 10.1,
         "market_rank": 3,
         "place_prob": 34.0,
         "fundamental_rank": 3,
         "odds": 8.1,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.1%，獨贏8.1）；基本面參考排名第3；近3仗0勝、2次入三甲（8/3/3）；9檔、負120磅、評分64，巴度／甘敏斯；落飛標籤無明顯變化（參考點21:40至今-1.39個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "武明",
         "market_prob": 9.0,
         "market_rank": 4,
         "place_prob": 30.7,
         "fundamental_rank": 6,
         "odds": 9.1,
         "place_odds": 3.7,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.0%，獨贏9.1）；基本面參考排名第6；近2仗0勝、0次入三甲（7/14）；5檔、負123磅、評分67，何澤堯／伍鵬志；落飛標籤輕微受注（參考點21:40至今+0.83個百分點）；爆冷訊號：入三甲概率31%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "驕陽雄心",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 28.2,
         "fundamental_rank": 1,
         "odds": 10,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏10）；基本面參考排名第1；近6仗3勝、5次入三甲（9/1/1/2/1/3）；12檔、負132磅、評分76，黎應揚／沈集成；落飛標籤無明顯變化（參考點21:40至今-0.59個百分點）；爆冷訊號：基本面參考第1高過市場第5；入三甲概率28%唔低",
         "risk": "12檔偏外，跑馬地要蝕位"
        }
       ],
       "summary": "臨場版（資料截至22:07，22:08發出，距開跑6分37秒）：市場頭5同初步版有變（初步版[2, 3, 4, 9, 12]→臨場[1, 2, 3, 4, 9]）（三甲主力4號、2號、9號，冷門備選3號、1號）。初步版至今最大升幅係4號利高八斗（+8.18個百分點）；參考點（21:40）至今最大郁動係4號利高八斗（+5.80個百分點，標籤中落飛）。4號利高八斗獨贏3.0、市場勝率27.2%。獨贏池HK$12,671,265、位置池HK$10,287,629；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁檔位/負磅/騎師/練馬師/馬名逐欄程式核對基線及初步版（12/12）全部一致；評分/配備跟基線，騎師減磅標示剔除後核對姓名一致。更易事項頁（22:08核實）：2026-12-23跑馬地第8/9場全部「--」，無退出/換騎師/後備補上。賠率並列：10.0倍1號、12號（排名5/6，跨3+2邊界）；55.0倍5號、10號（排名10/11）。",
       "data_as_of": "2026-12-23T22:07+08:00",
       "issued_at": "2026-12-23T22:08:22+08:00"
      }
     ],
     "race_info": "土星讓賽 1200米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 9,
      "winner_name": "假面勇士",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "平頭冠軍：9號假面勇士屬三甲主力（臨場排名第3、基本面參考第3、最終賠率9.4）同1號驕陽雄心屬冷門備選（臨場排名第5、基本面參考第1、最終賠率5.1）；頭4名：1號驕陽雄心（冷門備選）、9號假面勇士（三甲主力）、2號粵港資駒（三甲主力）、4號利高八斗（三甲主力），名單馬包辦頭4名（首3個名次3匹全入名單）。平頭處理：累計冠軍組別按最佳組別計三甲主力+1（冷門備選同場亦贏，另行披露，唔雙計場數）；log loss/Brier按兩匹平頭冠軍平均；尾段落飛實際勝場平頭各計0.5。累計28場：三甲主力命中18場（64.3%，基線60.9%）、3+2覆蓋19場（67.9%，基線78.7%）、冷門備選1、落飛留意0、名單外9。基本面與市場配對log loss差總和+7.6760（28場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.114、原始z=-3.114、修正門檻2.394、修正後p=0.0055，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期8.450勝（n=74）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 1號驕陽雄心；1: 9號假面勇士；3: 2號粵港資駒；4: 4號利高八斗",
      "note": "平頭冠軍9號假面勇士（三甲主力、臨場第3、T-3獨贏8.1、最終9.4，獨贏派47.00）同1號驕陽雄心（冷門備選、臨場第5、T-3獨贏10、最終5.1，獨贏派25.50；平頭派彩減半）；第3名2號粵港資駒（三甲主力）、第4名4號利高八斗（首選）跑第4，top1未中；名單馬包辦頭4名。臨場版log loss 2.3989、Brier 0.9911（平頭兩匹平均）；初步版log loss 2.3786（9號初步排第4、1號排第6）；基本面參考log loss 1.7175（1號排第1、9號排第3）。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口22:15開跑關閉）。賽果經雙源核實門檻先入帳：22:17雙源未公佈、22:27 bet.hkjc.com已公佈而localresults仍標預計派彩，兩輪擋住；22:32重讀雙源齊全、預計標示消失、派彩一致先通過。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：4號利高八斗（中落飛，+5.80pp）跑第4；2號粵港資駒（中落飛，+2.91pp）跑第3；3號武明（輕微受注，+0.83pp）跑第5名或以後（官方未列名次）。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[1]實際0.5勝對T-3預期0.082勝（n=1，平頭各計0.5）；1號尾段由臨場10至最終5.1、9號由8.1至9.4；最終市場log loss 2.1301 對臨場版 2.3989。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第8/9場全部「--」（22:32核實第9場），無退出/後備補上/換騎師/配備更改。",
      "rank_prelim": 4,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.398926,
      "logloss_correction": null,
      "logloss_market": 2.398926,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 4,
         "horse_name": "利高八斗",
         "rank": 1,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "粵港資駒",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 13.0
        },
        {
         "horse_no": 9,
         "horse_name": "假面勇士",
         "rank": 3,
         "pos": 2,
         "win_div": 47.0,
         "pla_div": 24.5
        },
        {
         "horse_no": 3,
         "horse_name": "武明",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "驕陽雄心",
         "rank": 5,
         "pos": 1,
         "win_div": 25.5,
         "pla_div": 18.0
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          1,
          9
         ],
         "names": [
          "驕陽雄心",
          "假面勇士"
         ],
         "div": 256.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          9
         ],
         "names": [
          "驕陽雄心",
          "假面勇士"
         ],
         "div": 74.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          2
         ],
         "names": [
          "驕陽雄心",
          "粵港資駒"
         ],
         "div": 31.0
        },
        {
         "type": "QPL",
         "horses": [
          2,
          9
         ],
         "names": [
          "粵港資駒",
          "假面勇士"
         ],
         "div": 56.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 72.5,
        "payout_pla": 55.5,
        "payout_total": 128.0,
        "net": 28.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 9,
     "start_time_hkt": "22:50",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "極光之子",
         "market_prob": 18.3,
         "market_rank": 1,
         "place_prob": 49.5,
         "fundamental_rank": 5,
         "odds": 4.1,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.3%，獨贏4.1）；基本面參考排名第5；近6仗3勝、3次入三甲（4/5/5/1/1/1）；12檔、負128磅、評分89，麥文堅／伍鵬志",
         "risk": "基本面參考只排第5，同市場睇法有分歧；12檔偏外，跑馬地要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "時時勇進",
         "market_prob": 14.7,
         "market_rank": 2,
         "place_prob": 41.9,
         "fundamental_rank": 8,
         "odds": 5.1,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "三甲主力：市場排名第2（14.7%，獨贏5.1）；基本面參考排名第8；近績欄空白（初出/未有往績顯示），基本面資料較少；2檔、負124磅、評分85，田泰安／告東尼",
         "risk": "基本面參考只排第8，同市場睇法有分歧；往績資料少，信心受限"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "包裝福星",
         "market_prob": 10.0,
         "market_rank": 3,
         "place_prob": 30.4,
         "fundamental_rank": 2,
         "odds": 7.5,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.0%，獨贏7.5）；基本面參考排名第2；近6仗2勝、2次入三甲（1/6/5/6/4/1）；5檔、負135磅、評分96，班德禮／呂健威",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "觀眾之力",
         "market_prob": 10.0,
         "market_rank": 4,
         "place_prob": 30.4,
         "fundamental_rank": 4,
         "odds": 7.5,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.0%，獨贏7.5）；基本面參考排名第4；近6仗2勝、4次入三甲（6/10/1/2/2/1）；7檔、負120磅、評分81，奧璇璧／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率30%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "幸運派彩",
         "market_prob": 9.7,
         "market_rank": 5,
         "place_prob": 29.7,
         "fundamental_rank": 3,
         "odds": 7.7,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.7%，獨贏7.7）；基本面參考排名第3；近6仗2勝、5次入三甲（2/1/3/4/1/2）；1檔、負125磅、評分86，巴度／徐雨石；爆冷訊號：基本面參考第3高過市場第5；入三甲概率30%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,011,623、位置池HK$647,771，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。 並列提示：[(2, 9, 3)] 市場概率並列（同獨贏賠率7.5），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2026-12-23T16:20+08:00",
       "issued_at": "2026-12-23T16:26:42+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "幸運派彩",
         "market_prob": 27.1,
         "market_rank": 1,
         "place_prob": 65.5,
         "fundamental_rank": 3,
         "odds": 3.0,
         "place_odds": 1.0,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.1%，獨贏3.0）；基本面參考排名第3；近6仗2勝、5次入三甲（2/1/3/4/1/2）；1檔、負125磅、評分86，巴度／徐雨石；落飛標籤中落飛（參考點22:22至今+6.72個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "盈好威楓",
         "market_prob": 14.8,
         "market_rank": 2,
         "place_prob": 43.7,
         "fundamental_rank": 1,
         "odds": 5.5,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.8%，獨贏5.5）；基本面參考排名第1；近6仗1勝、4次入三甲（1/2/4/3/3/11）；3檔、負118磅、評分79，紀仁安／姚本輝；落飛標籤中落飛（參考點22:22至今+2.43個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "極光之子",
         "market_prob": 9.8,
         "market_rank": 3,
         "place_prob": 31.1,
         "fundamental_rank": 5,
         "odds": 8.3,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.8%，獨贏8.3）；基本面參考排名第5；近6仗3勝、3次入三甲（4/5/5/1/1/1）；12檔、負128磅、評分89，麥文堅／伍鵬志；落飛標籤無明顯變化（參考點22:22至今+0.21個百分點）",
         "risk": "12檔偏外，跑馬地要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "時時勇進",
         "market_prob": 8.4,
         "market_rank": 4,
         "place_prob": 27.1,
         "fundamental_rank": 8,
         "odds": 9.7,
         "place_odds": 3.6,
         "steam_label": "無明顯變化",
         "confidence": "低",
         "reason": "冷門備選：市場排名第4（8.4%，獨贏9.7）；基本面參考排名第8；近績資料有限；2檔、負124磅、評分85，田泰安／告東尼；落飛標籤無明顯變化（參考點22:22至今-1.20個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "包裝福星",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.8,
         "fundamental_rank": 2,
         "odds": 9.8,
         "place_odds": 3.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.8）；基本面參考排名第2；近6仗2勝、2次入三甲（1/6/5/6/4/1）；5檔、負135磅、評分96，班德禮／呂健威；落飛標籤無明顯變化（參考點22:22至今-1.76個百分點）；爆冷訊號：基本面參考第2高過市場第5；入三甲概率27%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至22:41，22:42發出，距開跑7分19秒）：市場頭5同初步版有變（初步版[2, 4, 5, 6, 9]→臨場[2, 4, 5, 6, 12]）（三甲主力5號、12號、4號，冷門備選6號、2號）。初步版至今最大升幅係5號幸運派彩（+17.35個百分點）；參考點（22:22）至今最大郁動係5號幸運派彩（+6.72個百分點，標籤中落飛）。5號幸運派彩獨贏3.0、市場勝率27.1%。獨贏池HK$11,424,525、位置池HK$10,377,676；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁檔位/負磅/騎師/練馬師/馬名逐欄程式核對基線及初步版（12/12）全部一致；評分/配備跟基線，騎師減磅標示剔除後核對姓名一致。更易事項頁（22:42核實）：2026-12-23跑馬地第9場「--」，無退出/換騎師/後備補上；賠率頁12匹齊列、無退出標示。位置賠率異常：5號幸運派彩位置賠率1.0（≤1.0，只作顯示，唔入概率計算；排名以獨贏賠率計）。",
       "data_as_of": "2026-12-23T22:41+08:00",
       "issued_at": "2026-12-23T22:42:40+08:00"
      }
     ],
     "race_info": "海王星讓賽 1650米 第二班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 5,
      "winner_name": "幸運派彩",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍5號幸運派彩屬三甲主力（臨場排名第1、基本面參考第3、最終賠率2.8），首選命中；頭4名：5號幸運派彩（三甲主力）、8號一起美麗（名單外）、9號觀眾之力（名單外）、12號盈好威楓（三甲主力），名單馬入頭4名共2匹（冠軍同第4名），第2、3名屬名單外。累計29場：三甲主力命中19場（65.5%，基線60.9%）、3+2覆蓋20場（69.0%，基線78.7%）、冷門備選1、落飛留意0、名單外9。基本面與市場配對log loss差總和+8.3813（29場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.351、原始z=-3.351、修正門檻2.394、修正後p=0.0024，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期8.598勝（n=75）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 5號幸運派彩；2: 8號一起美麗；3: 9號觀眾之力；4: 12號盈好威楓",
      "note": "冠軍5號幸運派彩（三甲主力、臨場第1、T-3獨贏3.0、最終2.8，獨贏派28.00）勝出；頭4名依次5號幸運派彩（三甲主力）、8號一起美麗（名單外）、9號觀眾之力（名單外）、12號盈好威楓（三甲主力）；首選5號幸運派彩跑第1名，top1命中；第2名8號一起美麗同第3名9號觀眾之力屬名單外，第4名12號盈好威楓屬三甲主力。臨場版log loss 1.3066、Brier 0.5955；初步版log loss 2.3305（冠軍初步排第5）；基本面參考log loss 2.0118、冠軍排第3。",
      "correction_note": "無臨場更正（名單內馬匹無已核實退出/換騎師；更正窗口22:50開跑關閉）。賽果經雙源核實門檻先入帳：22:57雙源未公佈/預計派彩、23:02 bet.hkjc.com已公佈而localresults仍標預計派彩，兩輪擋住；23:07重讀雙源齊全、預計標示消失、派彩一致先通過。",
      "steam_note": "臨場落飛（參考點至今升幅最大三匹）：5號幸運派彩（中落飛，+6.72pp）跑第1名；12號盈好威楓（中落飛，+2.43pp）跑第4名；4號極光之子（無明顯變化，+0.21pp）跑第5名或以後（官方未列名次）。強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，最高標中落飛）。尾段（臨場版至最終賠率）：中落飛以上組別[12]實際0勝對T-3預期0.148勝（n=1）；冠軍5號尾段由臨場3.0至最終2.8；最終市場log loss 1.2352 對臨場版 1.3066。臨場版按更正規則不變（無已核實退出/換騎師）。",
      "news_note": "無已核實突發消息調整（news_adj全0）；更易事項第9場「--」（22:47核實），無退出/後備補上/換騎師/配備更改。",
      "rank_prelim": 5,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.306585,
      "logloss_correction": null,
      "logloss_market": 1.306585,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 5,
         "horse_name": "幸運派彩",
         "rank": 1,
         "pos": 1,
         "win_div": 28.0,
         "pla_div": 13.5
        },
        {
         "horse_no": 12,
         "horse_name": "盈好威楓",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 4,
         "horse_name": "極光之子",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "時時勇進",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "包裝福星",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 28.0,
        "payout_pla": 13.5,
        "payout_total": 41.5,
        "net": -58.5
       },
       "combo_data_missing": false
      }
     }
    }
   ],
   "summary": "2026-12-23（星期三）跑馬地夜賽全日總結（框架 v1.2 市場主導 3+2，紙上分析，9場全覆盤，賽果逐場雙源核實門檻通過；總結於 2026-12-24 工具檢查時補回 ledger，數字全部由 ledger 重算）：今日冠軍組別——三甲主力7場（R2 12號總統輝煌（臨場第3）、R3 2號好實力（臨場第2）、R4 9號天寶威威（臨場第1）、R5 6號步風雷（臨場第2）、R7 10號明德輝煌（臨場第1）、R8 9號假面勇士（臨場第3）、R9 5號幸運派彩（臨場第1））、冷門備選1場（R6 8號鋼鐵安防（臨場第5）；另 R8 冷門備選 1號驕陽雄心同三甲主力 9號假面勇士平頭冠軍，覆蓋按最佳組別計一次，唔重複計）、落飛留意0場、名單外1場（R1 11號精算特殊（臨場第7））；首選（市場頭名）3/9命中（R4 9號天寶威威（臨場第1）、R7 10號明德輝煌（臨場第1）、R9 5號幸運派彩（臨場第1））。今日三甲主力覆蓋7/9（77.8%，回測基線60.9%），3+2覆蓋8/9（88.9%，基線78.7%）；名單馬入頭3名共20匹次、入頭4名共25匹次（9場×頭4共36個位置入面佔25個）。累計29場：三甲主力19場（65.5%對基線60.9%）、冷門備選1、落飛留意0、名單外9；3+2覆蓋20/29（69.0%對基線78.7%，細樣本，照實披露）；首選累計4/29。準確度：今日臨場版（T-3）log loss總和17.9513（平均1.9946），最終市場18.1467（平均2.0163）；初步版21.3581（平均2.3731）；基本面參考20.5674（平均2.2853）。累計29場：臨場版log loss總和63.9219（平均2.2042）、最終市場61.9093（平均2.1348）、基本面72.3031（平均2.4932）。方向評估（已計多重測試修正）：N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕）；基本面與市場配對log loss差總和+8.3813（29場，基本面較差為正），基本面改善原始z=-3.351、修正門檻2.394、修正後p=0.0024，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」，支持維持市場主導，唔加權。落飛組別：強落飛全日0匹（賠率頁無逐匹投注額，強落飛門檻未可核實）；尾段中落飛以上組別累計8.5勝對T-3預期8.598勝（n=75，平頭冠軍計0.5勝），只記錄，唔構成改決策點證據。紙上ROI（每注$10、官方派彩）：累計29場首選獨贏-61.5%、三甲主力獨贏+21.3%、3+2名單獨贏-12.7%、三甲主力位置-0.4%、3+2名單位置-8.2%；全部係紙上量度，樣本遠未到200場深檢視門檻，唔作優勢聲稱。時間預算：9場臨場版margin（發出至開跑）——R1 365秒、R2 384秒、R3 406秒、R4 508秒、R5 404秒、R6 426秒、R7 436秒、R8 397秒、R9 439秒；最細365秒，全日無一場低過60秒，全部達「至少2分鐘margin」目標。結構檢視結論：今日3+2覆蓋8/9，冷門備選首度有冠軍（R6）兼 R8 平頭，屬細樣本波動範圍內嘅觀察，未達改方向證據門檻；要唔要改方向——唔改（證據支持現行市場主導；改方向要達修正門檻加用戶批准，沉默唔等於批准）。深檢視喺200場或20個賽日先做。數據缺口：賠率頁全日無逐匹獨贏投注額，強落飛組別未可測（最高標中落飛）；R8、R9 覆盤曾因派彩標籤未除而延遲正式入帳，後已雙源通過補回；全日無臨場更正觸發（無已核實退出/換騎師影響名單馬匹）。",
   "structural_conclusion": "結構檢視（2026-12-23 跑馬地9場，累計29場）：三甲主力19/29、3+2覆蓋20/29，冷門備選首度有冠軍；基本面改善z=-3.351（N=3、修正門檻2.394），係支持現行市場主導方法嘅證據，唔加權、唔改3+2定義；強落飛0匹未可測，尾段落飛8.5勝對預期8.598勝（n=75）只記錄。深檢視喺200場或20個賽日先做；改方向要達修正門檻加用戶批准。"
  },
  {
   "date": "2026-12-26",
   "venue": "ST",
   "venue_zh": "沙田",
   "races": [
    {
     "race_no": 1,
     "start_time_hkt": "12:30",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "大才",
         "market_prob": 14.6,
         "market_rank": 1,
         "place_prob": 40.9,
         "fundamental_rank": 2,
         "odds": 5.5,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（14.6%，獨贏5.5）；基本面參考排名第2；近6仗0勝、1次入三甲（6/6/2/4/5/8）；7檔、負135磅、評分40，袁幸堯／葉楚航",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 14,
         "horse_name": "紅旺繽紛",
         "market_prob": 13.9,
         "market_rank": 2,
         "place_prob": 39.2,
         "fundamental_rank": 9,
         "odds": 5.8,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.9%，獨贏5.8）；基本面參考排名第9；近6仗0勝、2次入三甲（12/5/2/9/7/3）；13檔、負118磅、評分23，蔡明紹／韋達",
         "risk": "基本面參考只排第9，同市場睇法有分歧；13檔偏外，沙田外檔要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 10,
         "horse_name": "摘星聲升",
         "market_prob": 11.5,
         "market_rank": 3,
         "place_prob": 33.6,
         "fundamental_rank": 14,
         "odds": 7.0,
         "place_odds": 2.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.5%，獨贏7.0）；基本面參考排名第14；近6仗0勝、0次入三甲（7/14/10/10/12/14）；9檔、負124磅、評分29，巴度／黎昭昇",
         "risk": "基本面參考只排第14，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "牛精豪情",
         "market_prob": 9.9,
         "market_rank": 4,
         "place_prob": 29.6,
         "fundamental_rank": 13,
         "odds": 8.1,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.9%，獨贏8.1）；基本面參考排名第13；近6仗0勝、0次入三甲（4/5/5/4/8/12）；11檔、負126磅、評分31，田泰安／桂福特；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率30%",
         "risk": "基本面參考只排第13，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "明亮光輝",
         "market_prob": 9.1,
         "market_rank": 5,
         "place_prob": 27.5,
         "fundamental_rank": 10,
         "odds": 8.8,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.1%，獨贏8.8）；基本面參考排名第10；近6仗0勝、0次入三甲（9/4/6/4/8/6）；1檔、負127磅、評分32，金誠剛／廖康銘；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率28%",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$2,644,268、位置池HK$2,281,522，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "萬里雲",
         "market_prob": 21.5,
         "market_rank": 1,
         "place_prob": 55.2,
         "fundamental_rank": 1,
         "odds": 3.8,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.5%，獨贏3.8）；基本面參考排名第1；近6仗1勝、2次入三甲（11/3/1/7/12/6）；3檔、負135磅、評分40，艾兆禮／賀賢；落飛標籤無明顯變化（參考點12:02至今+0.05個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "大才",
         "market_prob": 13.0,
         "market_rank": 2,
         "place_prob": 37.9,
         "fundamental_rank": 2,
         "odds": 6.3,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.0%，獨贏6.3）；基本面參考排名第2；近6仗0勝、1次入三甲（6/6/2/4/5/8）；7檔、負135磅、評分40，袁幸堯／葉楚航；落飛標籤無明顯變化（參考點12:02至今-0.18個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 9,
         "horse_name": "牛精豪情",
         "market_prob": 10.5,
         "market_rank": 3,
         "place_prob": 31.7,
         "fundamental_rank": 13,
         "odds": 7.8,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.5%，獨贏7.8）；基本面參考排名第13；近6仗0勝、0次入三甲（4/5/5/4/8/12）；11檔、負126磅、評分31，田泰安／桂福特；落飛標籤無明顯變化（參考點12:02至今+0.16個百分點）",
         "risk": "基本面參考只排第13，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 7,
         "horse_name": "海鑽石",
         "market_prob": 9.7,
         "market_rank": 4,
         "place_prob": 29.7,
         "fundamental_rank": 3,
         "odds": 8.4,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.7%，獨贏8.4）；基本面參考排名第3；近6仗0勝、1次入三甲（3/9/14/6/9/6）；4檔、負129磅、評分34，黎應揚／伍鵬志；落飛標籤無明顯變化（參考點12:02至今-0.09個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率30%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "疾風財子",
         "market_prob": 8.8,
         "market_rank": 5,
         "place_prob": 27.1,
         "fundamental_rank": 4,
         "odds": 9.3,
         "place_odds": 3.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.8%，獨贏9.3）；基本面參考排名第4；近6仗0勝、0次入三甲（11/9/6/11/12/9）；14檔、負135磅、評分40，麥文堅／方嘉柏；落飛標籤無明顯變化（參考點12:02至今-0.07個百分點）；爆冷訊號：基本面參考第4高過市場第5；入三甲概率27%唔低",
         "risk": "14檔偏外，沙田外檔要蝕位"
        }
       ],
       "summary": "臨場版（資料截至12:21，12:23發出，距開跑6分24秒）：市場頭5同初步版有變（初步版[3, 8, 9, 10, 14]→臨場[1, 2, 3, 7, 9]）（三甲主力2號、3號、9號，冷門備選7號、1號）。初步版至今最大升幅係2號萬里雲（+15.33個百分點）；參考點（12:02）至今最大郁動係4號電子騰飛（+0.20個百分點，標籤無明顯變化）。2號萬里雲獨贏3.8、市場勝率21.5%。獨贏池HK$6,347,296、位置池HK$6,659,206；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致（基線值，官方排位表10:16建立、更易事項無變動）。更易事項第1場顯示「--」，無退出、無後備補上、無換騎師（racing.hkjc.com，12:22讀取）；12:17 tick 核對11場全「--」。賠率並列：21.0倍5號、14號（排名10/11）。",
       "data_as_of": "2026-12-26T12:21+08:00",
       "issued_at": "2026-12-26T12:23:35+08:00"
      },
      {
       "stage": "live_correction",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "萬里雲",
         "market_prob": 24.7,
         "market_rank": 1,
         "place_prob": 55.2,
         "fundamental_rank": 1,
         "odds": 3.8,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力（更正版）：3號大才退出後按12:27快照市場排名順延，順延後排名第1（重歸一化市場勝率24.7%）；基本面參考排名第1",
         "risk": "更正喺開跑後先核實到（遲發現），唔係開跑前發出嘅名單；原臨場版保留同時量度"
        },
        {
         "rank": 2,
         "horse_no": 9,
         "horse_name": "牛精豪情",
         "market_prob": 12.0,
         "market_rank": 2,
         "place_prob": 31.7,
         "fundamental_rank": 13,
         "odds": 7.8,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力（更正版）：3號大才退出後按12:27快照市場排名順延，順延後排名第2（重歸一化市場勝率12.0%）；基本面參考排名第13",
         "risk": "更正喺開跑後先核實到（遲發現），唔係開跑前發出嘅名單；原臨場版保留同時量度"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "海鑽石",
         "market_prob": 11.2,
         "market_rank": 3,
         "place_prob": 29.7,
         "fundamental_rank": 3,
         "odds": 8.4,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力（更正版）：3號大才退出後按12:27快照市場排名順延，順延後排名第3（重歸一化市場勝率11.2%）；基本面參考排名第3",
         "risk": "更正喺開跑後先核實到（遲發現），唔係開跑前發出嘅名單；原臨場版保留同時量度"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "疾風財子",
         "market_prob": 10.1,
         "market_rank": 4,
         "place_prob": 27.1,
         "fundamental_rank": 4,
         "odds": 9.3,
         "place_odds": 3.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選（更正版）：3號大才退出後按12:27快照市場排名順延，順延後排名第4（重歸一化市場勝率10.1%）；基本面參考排名第4",
         "risk": "更正喺開跑後先核實到（遲發現），唔係開跑前發出嘅名單；原臨場版保留同時量度"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "明亮光輝",
         "market_prob": 7.8,
         "market_rank": 5,
         "place_prob": 21.6,
         "fundamental_rank": 10,
         "odds": 11,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選（更正版）：3號大才退出後按12:27快照市場排名順延，順延後排名第5（重歸一化市場勝率7.8%）；基本面參考排名第10",
         "risk": "更正喺開跑後先核實到（遲發現），唔係開跑前發出嘅名單；原臨場版保留同時量度"
        }
       ],
       "summary": "臨場更正（遲發現）：3號大才12:29退出競賽，12:42先核實（開跑後），未及開跑前發出；按12:27快照排名順延，8號明亮光輝補入冷門備選，新名單三甲主力2、9、7號、冷門備選1、8號。原臨場版保留。",
       "news": [
        {
         "text": "3號大才退出競賽（26/12 12:29，racing.hkjc.com更易事項，12:42核實，遲發現）",
         "time": "2026-12-26T12:29+08:00",
         "verified": true
        }
       ],
       "data_as_of": "2026-12-26T12:27+08:00",
       "issued_at": "2026-12-26T12:45+08:00",
       "correction": {
        "note": "3號大才原屬三甲主力，12:29退出競賽（racing.hkjc.com更易事項「3 號馬 大才 退出競賽。(26/12 12:29)」），無後備補上；12:42核實，屬遲發現更正，唔係開跑前發出。補上馬按最後退出前快照（12:27）市場排名順延：8號明亮光輝原排名第6（獨贏11、位置2.0，12:27快照）。",
        "trigger": "withdrawal",
        "affected": "3 號 大才",
        "replacement": "8 號 明亮光輝",
        "verified": true
       }
      }
     ],
     "race_info": "聖誕花讓賽 1200米 第五班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 9,
      "winner_name": "牛精豪情",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍9號牛精豪情屬三甲主力（臨場排名第3、基本面參考第13、最終賠率10），頭4名：9號牛精豪情（三甲主力）、14號紅旺繽紛（名單外）、13號快樂寶寶（名單外）、12號八里旺（名單外），名單馬入頭4名共1匹（只有冠軍），第2、3、4名屬名單外。3號大才（三甲主力）開跑前1分鐘退出，更正遲發現（見correction_note）。累計30場：三甲主力命中20場（66.7%，基線60.9%）、3+2覆蓋21場（70.0%，基線78.7%）、冷門備選1、落飛留意0、名單外9。冷門備選入三甲率16/60（26.7%），三甲主力入三甲率46/90（51.1%）。基本面與市場配對log loss差總和+9.5715（30場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.602、原始z=-3.602、修正門檻2.394、修正後p=0.0009，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期8.785勝（n=78）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 9號牛精豪情；2: 14號紅旺繽紛；3: 13號快樂寶寶；4: 12號八里旺",
      "note": "冠軍9號牛精豪情（三甲主力、臨場第3、T-3獨贏7.8、最終10，獨贏派102.00）勝出；頭4名依次9號牛精豪情（三甲主力）、14號紅旺繽紛（名單外）、13號快樂寶寶（名單外）、12號八里旺（名單外）；首選2號萬里雲未入頭4名，top1未命中；3號大才退出未跑。臨場版log loss 2.2559、Brier 0.8990；初步版log loss 2.3108（冠軍初步排第4）；基本面參考log loss 3.4462、冠軍排第13。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回102.00、位置回27.50；3號退出退款唔計入紙上ROI口徑（同累計重算口徑一致）。",
      "correction_note": "臨場更正（遲發現，唔係開跑前發出）：3號大才（三甲主力）12:29退出競賽（racing.hkjc.com更易事項，12:42核實）；臨場版12:23發出時更易事項「--」、12:27快照仍顯示3號賠率6.6，退出喺開跑前1分鐘發生，監察輪次未及喺開跑前核實同發更正，12:42讀賽果時先發現。按最後一個退出前快照（12:27）市場排名順延，8號明亮光輝（原排名第6）補入冷門備選，更正版名單三甲主力2、9、7號、冷門備選1、8號；冠軍9號喺更正版排第2，仍屬三甲主力；更正版log loss 2.1169 對原臨場版 2.2559。原臨場版保留，兩版同時量度；累計命中以原臨場版計。",
      "steam_note": "臨場落飛標籤全場「無明顯變化」，強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實）。尾段（臨場12:21至最終賠率，退出馬除外）：中落飛以上組別[6, 7, 12]實際0勝對T-3預期0.187勝（n=3）；冠軍9號尾段由臨場7.8至最終10（退熱）；最終市場log loss 2.5050 對臨場版 2.2559。",
      "news_note": "無news_adj調整；3號大才12:29退出（更易事項），臨場版發出時（12:23）更易事項「--」，12:27快照仍有賠率，退出喺開跑前1分鐘，12:42先核實。",
      "rank_prelim": 4,
      "rank_live": 3,
      "rank_correction": 2,
      "rank_market": 3,
      "logloss_live": 2.255864,
      "logloss_correction": 2.116911,
      "logloss_market": 2.255864,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "萬里雲",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "牛精豪情",
         "rank": 2,
         "pos": 1,
         "win_div": 102.0,
         "pla_div": 27.5
        },
        {
         "horse_no": 7,
         "horse_name": "海鑽石",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "疾風財子",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "明亮光輝",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 102.0,
        "payout_pla": 27.5,
        "payout_total": 129.5,
        "net": 29.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 2,
     "start_time_hkt": "13:00",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "東方魅影",
         "market_prob": 22.9,
         "market_rank": 1,
         "place_prob": 58.0,
         "fundamental_rank": 1,
         "odds": 3.4,
         "place_odds": 1.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.9%，獨贏3.4）；基本面參考排名第1；近6仗1勝、4次入三甲（1/3/7/5/3/2）；1檔、負129磅、評分34，黃寶妮／大衛希斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "光輝歲月",
         "market_prob": 13.9,
         "market_rank": 2,
         "place_prob": 40.5,
         "fundamental_rank": 3,
         "odds": 5.6,
         "place_odds": 1.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.9%，獨贏5.6）；基本面參考排名第3；近6仗1勝、2次入三甲（10/1/5/6/9/3）；4檔、負135磅、評分40，霍宏聲／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "我最好",
         "market_prob": 11.6,
         "market_rank": 3,
         "place_prob": 34.9,
         "fundamental_rank": 2,
         "odds": 6.7,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.6%，獨贏6.7）；基本面參考排名第2；近6仗1勝、2次入三甲（5/12/1/3/7/6）；6檔、負135磅、評分40，袁幸堯／伍鵬志",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "巴閉佬",
         "market_prob": 9.5,
         "market_rank": 4,
         "place_prob": 29.3,
         "fundamental_rank": 10,
         "odds": 8.2,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.5%，獨贏8.2）；基本面參考排名第10；近6仗0勝、2次入三甲（12/12/2/6/3/11）；13檔、負119磅、評分24，楊明綸／呂健威；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率29%",
         "risk": "基本面參考只排第10，同市場睇法有分歧；13檔偏外，沙田外檔要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "海洋帝君",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.0,
         "fundamental_rank": 5,
         "odds": 9.4,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.4）；基本面參考排名第5；近6仗1勝、2次入三甲（8/9/1/13/11/3）；2檔、負124磅、評分29，鍾易禮／徐雨石；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,618,442、位置池HK$1,302,436，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 11,
         "horse_name": "知恩圖報",
         "market_prob": 18.1,
         "market_rank": 1,
         "place_prob": 48.9,
         "fundamental_rank": 8,
         "odds": 4.5,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.1%，獨贏4.5）；基本面參考排名第8；近6仗0勝、2次入三甲（4/3/3/5/10/5）；9檔、負116磅、評分21，田泰安／鄭俊偉；落飛標籤無明顯變化（參考點12:41至今-1.20個百分點）",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "東方魅影",
         "market_prob": 15.1,
         "market_rank": 2,
         "place_prob": 42.6,
         "fundamental_rank": 1,
         "odds": 5.4,
         "place_odds": 1.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.1%，獨贏5.4）；基本面參考排名第1；近6仗1勝、4次入三甲（1/3/7/5/3/2）；1檔、負129磅、評分34，黃寶妮／大衛希斯；落飛標籤無明顯變化（參考點12:41至今+0.08個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "怪獸叉燒",
         "market_prob": 12.0,
         "market_rank": 3,
         "place_prob": 35.3,
         "fundamental_rank": 12,
         "odds": 6.8,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.0%，獨贏6.8）；基本面參考排名第12；近6仗0勝、0次入三甲（6/6/4/10/12/7）；3檔、負116磅、評分21，蔡明紹／丁冠豪；落飛標籤無明顯變化（參考點12:41至今-0.49個百分點）",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "我最好",
         "market_prob": 9.6,
         "market_rank": 4,
         "place_prob": 29.2,
         "fundamental_rank": 2,
         "odds": 8.5,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.6%，獨贏8.5）；基本面參考排名第2；近6仗1勝、2次入三甲（5/12/1/3/7/6）；6檔、負135磅、評分40，袁幸堯／伍鵬志；落飛標籤無明顯變化（參考點12:41至今-0.18個百分點）；爆冷訊號：基本面參考第2高過市場第4；入三甲概率29%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "光輝歲月",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 25.3,
         "fundamental_rank": 3,
         "odds": 10,
         "place_odds": 3.5,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏10）；基本面參考排名第3；近6仗1勝、2次入三甲（10/1/5/6/9/3）；4檔、負135磅、評分40，霍宏聲／游達榮；落飛標籤輕微受注（參考點12:41至今+0.78個百分點）；爆冷訊號：基本面參考第3高過市場第5；入三甲概率25%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至12:50，12:52發出，距開跑7分17秒）：市場頭5同初步版有變（初步版[2, 3, 6, 8, 10]→臨場[2, 3, 6, 11, 12]）（三甲主力11號、6號、12號，冷門備選3號、2號）。初步版至今最大升幅係11號知恩圖報（+12.97個百分點）；參考點（12:41）至今最大郁動係2號光輝歲月（+0.78個百分點，標籤輕微受注）。11號知恩圖報獨贏4.5、市場勝率18.1%。獨贏池HK$7,211,670、位置池HK$7,442,785；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致（基線值，官方排位表10:16建立、更易事項無變動）。更易事項第2場顯示「--」，無退出、無後備補上、無換騎師（racing.hkjc.com，12:51讀取）；第3場亦「--」。全天候跑道、好地，度地儀2.72、硬度計9.17（11:30更新）。",
       "data_as_of": "2026-12-26T12:50+08:00",
       "issued_at": "2026-12-26T12:52:42+08:00"
      }
     ],
     "race_info": "鳳仙花讓賽 1800米 第五班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 3,
      "winner_name": "我最好",
      "winner_group": "longshot2",
      "winner_group_label": "冷門備選",
      "structural": "冠軍3號我最好屬冷門備選（臨場排名第4、基本面參考第2、最終賠率12.5），頭4名：3號我最好（冷門備選）、2號光輝歲月（冷門備選）、12號怪獸叉燒（三甲主力）、6號東方魅影（三甲主力），頭4名全部屬3+2名單（頭3名全入名單），三甲主力12號入第3、6號第4，首選11號未入頭4。累計31場：三甲主力命中20場（64.5%，基線60.9%）、3+2覆蓋22場（71.0%，基線78.7%）、冷門備選2、落飛留意0、名單外9。冷門備選入三甲率18/62（29.0%），三甲主力入三甲率47/93（50.5%）。基本面與市場配對log loss差總和+9.0357（31場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.239、原始z=-3.239、修正門檻2.394、修正後p=0.0036，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期8.987勝（n=80）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 3號我最好；2: 2號光輝歲月；3: 12號怪獸叉燒；4: 6號東方魅影",
      "note": "冠軍3號我最好（冷門備選、臨場第4、T-3獨贏8.5、最終12.5，獨贏派125.00）勝出；頭4名依次3號我最好（冷門備選）、2號光輝歲月（冷門備選）、12號怪獸叉燒（三甲主力）、6號東方魅影（三甲主力），全部屬3+2名單；首選11號知恩圖報未入頭4名，top1未命中。臨場版log loss 2.3426、Brier 0.9122；初步版log loss 2.1541（冠軍初步排第3）；基本面參考log loss 1.8067、冠軍排第2。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回125.00、位置回107.00（3號41.50+2號39.50+12號26.00）；名單互搭中連贏2,3派821.50同位置Q三組（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：2號輕微受注，其餘無明顯變化，強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實）。尾段（臨場至最終賠率13:03更新）：中落飛以上組別[5, 6]實際0勝對T-3預期0.202勝（n=2）；冠軍3號尾段由臨場8.5至最終12.5；最終市場log loss 2.6946 對臨場版 2.3426。",
      "news_note": "無news_adj調整；更易事項第2場「--」，無退出/後備/換騎師。",
      "rank_prelim": 3,
      "rank_live": 4,
      "rank_correction": null,
      "rank_market": 4,
      "logloss_live": 2.342553,
      "logloss_correction": null,
      "logloss_market": 2.342553,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 11,
         "horse_name": "知恩圖報",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "東方魅影",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "怪獸叉燒",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 26.0
        },
        {
         "horse_no": 3,
         "horse_name": "我最好",
         "rank": 4,
         "pos": 1,
         "win_div": 125.0,
         "pla_div": 41.5
        },
        {
         "horse_no": 2,
         "horse_name": "光輝歲月",
         "rank": 5,
         "pos": 2,
         "win_div": null,
         "pla_div": 39.5
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          2,
          3
         ],
         "names": [
          "光輝歲月",
          "我最好"
         ],
         "div": 821.5
        },
        {
         "type": "QPL",
         "horses": [
          2,
          3
         ],
         "names": [
          "光輝歲月",
          "我最好"
         ],
         "div": 253.0
        },
        {
         "type": "QPL",
         "horses": [
          3,
          12
         ],
         "names": [
          "我最好",
          "怪獸叉燒"
         ],
         "div": 172.0
        },
        {
         "type": "QPL",
         "horses": [
          2,
          12
         ],
         "names": [
          "光輝歲月",
          "怪獸叉燒"
         ],
         "div": 178.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 125.0,
        "payout_pla": 107.0,
        "payout_total": 232.0,
        "net": 132.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 3,
     "start_time_hkt": "13:30",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "紫荊傳令",
         "market_prob": 34.1,
         "market_rank": 1,
         "place_prob": 78.2,
         "fundamental_rank": 1,
         "odds": 2.3,
         "place_odds": 1.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（34.1%，獨贏2.3）；基本面參考排名第1；近6仗1勝、4次入三甲（1/3/2/3/4/7）；2檔、負131磅、評分90，麥文堅／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "勇謀神駒",
         "market_prob": 17.8,
         "market_rank": 2,
         "place_prob": 55.4,
         "fundamental_rank": 6,
         "odds": 4.4,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（17.8%，獨贏4.4）；基本面參考排名第6；近4仗0勝、0次入三甲（4/4/5/11）；4檔、負124磅、評分83，杜苑欣／沈集成",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "川河靈駒",
         "market_prob": 17.8,
         "market_rank": 3,
         "place_prob": 55.4,
         "fundamental_rank": 8,
         "odds": 4.4,
         "place_odds": 1.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（17.8%，獨贏4.4）；基本面參考排名第8；近2仗0勝、0次入三甲（6/11）；3檔、負119磅、評分78，蔡明紹／方嘉柏",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "奔放",
         "market_prob": 9.9,
         "market_rank": 4,
         "place_prob": 35.0,
         "fundamental_rank": 3,
         "odds": 7.9,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.9%，獨贏7.9）；基本面參考排名第3；近6仗1勝、4次入三甲（5/9/2/1/3/2）；8檔、負124磅、評分83，田泰安／告東尼；爆冷訊號：基本面參考第3高過市場第4；入三甲概率35%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "勇霸神駒",
         "market_prob": 6.0,
         "market_rank": 5,
         "place_prob": 22.3,
         "fundamental_rank": 7,
         "odds": 13,
         "place_odds": 3.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.0%，獨贏13）；基本面參考排名第7；近3仗0勝、0次入三甲（10/7/8）；5檔、負120磅、評分79，黃智弘／沈集成；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率22%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,079,229、位置池HK$846,512，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "紫荊傳令",
         "market_prob": 45.6,
         "market_rank": 1,
         "place_prob": 88.6,
         "fundamental_rank": 1,
         "odds": 1.8,
         "place_odds": 1.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（45.6%，獨贏1.8）；基本面參考排名第1；近6仗1勝、4次入三甲（1/3/2/3/4/7）；2檔、負131磅、評分90，麥文堅／游達榮；落飛標籤無明顯變化（參考點13:13至今+0.06個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "勇謀神駒",
         "market_prob": 14.7,
         "market_rank": 2,
         "place_prob": 52.9,
         "fundamental_rank": 6,
         "odds": 5.6,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.7%，獨贏5.6）；基本面參考排名第6；近4仗0勝、0次入三甲（4/4/5/11）；4檔、負124磅、評分83，杜苑欣／沈集成；落飛標籤無明顯變化（參考點13:13至今-0.52個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "昭易搵",
         "market_prob": 12.4,
         "market_rank": 3,
         "place_prob": 46.8,
         "fundamental_rank": 4,
         "odds": 6.6,
         "place_odds": 1.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.4%，獨贏6.6）；基本面參考排名第4；近6仗1勝、2次入三甲（2/1/11/6/4/12）；7檔、負116磅、評分75，巴度／方嘉柏；落飛標籤無明顯變化（參考點13:13至今-0.37個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "奔放",
         "market_prob": 9.5,
         "market_rank": 4,
         "place_prob": 37.7,
         "fundamental_rank": 3,
         "odds": 8.6,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.5%，獨贏8.6）；基本面參考排名第3；近6仗1勝、4次入三甲（5/9/2/1/3/2）；8檔、負124磅、評分83，田泰安／告東尼；落飛標籤無明顯變化（參考點13:13至今-0.21個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率38%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "安騁",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 33.0,
         "fundamental_rank": 2,
         "odds": 10,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏10）；基本面參考排名第2；近6仗0勝、1次入三甲（7/9/13/2/4/10）；1檔、負135磅、評分94，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點13:13至今+0.01個百分點）；爆冷訊號：基本面參考第2高過市場第5；入三甲概率33%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至13:22，13:24發出，距開跑5分15秒）：市場頭5同初步版有變（初步版[2, 3, 4, 6, 7]→臨場[1, 2, 3, 4, 8]）（三甲主力2號、3號、8號，冷門備選4號、1號）。初步版至今最大升幅係2號紫荊傳令（+11.48個百分點）；參考點（13:13）至今最大郁動係7號川河靈駒（+0.38個百分點，標籤無明顯變化）。2號紫荊傳令獨贏1.8、市場勝率45.6%。獨贏池HK$6,010,031、位置池HK$4,947,511；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名8/8同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅除6號按更易事項改118磅外其餘基線同初步版一致。更易事項第3場：6號勇霸神駒將負118磅（26/12 13:12，基線120磅，臨場版以118磅計）；無退出、無後備補上、無換騎師（racing.hkjc.com，13:23讀取）；第4場「--」。草地A賽道好地，度地儀2.72。8號昭易搵位置賠率頁面顯示1.0，照錄未估。",
       "data_as_of": "2026-12-26T13:22+08:00",
       "issued_at": "2026-12-26T13:24:44+08:00"
      }
     ],
     "race_info": "歐石楠讓賽 2000米 第二班",
     "runners_count": 8,
     "review": {
      "winner_horse_no": 3,
      "winner_name": "勇謀神駒",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍3號勇謀神駒屬三甲主力（臨場排名第2、基本面參考第6、最終賠率7.6），頭4名：3號勇謀神駒（三甲主力）、2號紫荊傳令（三甲主力）、8號昭易搵（三甲主力）、7號川河靈駒（名單外），頭3名全部屬三甲主力（2號第2、8號第3），冷門備選4號、1號未入頭4，首選2號跑第2。累計32場：三甲主力命中21場（65.6%，基線60.9%）、3+2覆蓋23場（71.9%，基線78.7%）、冷門備選2、落飛留意0、名單外9。冷門備選入三甲率18/64（28.1%），三甲主力入三甲率50/96（52.1%）。基本面與市場配對log loss差總和+9.9764（32場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.485、原始z=-3.485、修正門檻2.394、修正後p=0.0015，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期9.588勝（n=83）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 3號勇謀神駒；2: 2號紫荊傳令；3: 8號昭易搵；4: 7號川河靈駒",
      "note": "冠軍3號勇謀神駒（三甲主力、臨場第2、T-3獨贏5.6、最終7.6，獨贏派76.00）勝出；頭4名依次3號勇謀神駒（三甲主力）、2號紫荊傳令（三甲主力）、8號昭易搵（三甲主力）、7號川河靈駒（名單外），頭3名全屬三甲主力；首選2號紫荊傳令跑第2，top1未命中。臨場版log loss 1.9205、Brier 0.9708；初步版log loss 1.7243（冠軍初步排第2）；基本面參考log loss 2.8612、冠軍排第6。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回76.00、位置回43.00（3號17.50+2號10.50+8號15.00）；名單互搭中連贏2,3派49.50同位置Q三組（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：全場無明顯變化，強落飛0匹（賠率頁無逐匹投注額，強落飛門檻未可核實）。尾段（臨場13:22至最終賠率13:31更新）：中落飛以上組別[2, 6, 8]實際0勝對T-3預期0.601勝（n=3）；冠軍3號尾段由臨場5.6至最終7.6；最終市場log loss 2.2480 對臨場版 1.9205。",
      "news_note": "無news_adj調整；更易事項第3場只有6號勇霸神駒將負118磅（13:12），無退出/後備/換騎師。",
      "rank_prelim": 2,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.920457,
      "logloss_correction": null,
      "logloss_market": 1.920457,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "紫荊傳令",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 10.5
        },
        {
         "horse_no": 3,
         "horse_name": "勇謀神駒",
         "rank": 2,
         "pos": 1,
         "win_div": 76.0,
         "pla_div": 17.5
        },
        {
         "horse_no": 8,
         "horse_name": "昭易搵",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 15.0
        },
        {
         "horse_no": 4,
         "horse_name": "奔放",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "安騁",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          2,
          3
         ],
         "names": [
          "紫荊傳令",
          "勇謀神駒"
         ],
         "div": 49.5
        },
        {
         "type": "QPL",
         "horses": [
          2,
          3
         ],
         "names": [
          "紫荊傳令",
          "勇謀神駒"
         ],
         "div": 22.5
        },
        {
         "type": "QPL",
         "horses": [
          3,
          8
         ],
         "names": [
          "勇謀神駒",
          "昭易搵"
         ],
         "div": 35.5
        },
        {
         "type": "QPL",
         "horses": [
          2,
          8
         ],
         "names": [
          "紫荊傳令",
          "昭易搵"
         ],
         "div": 18.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 76.0,
        "payout_pla": 43.0,
        "payout_total": 119.0,
        "net": 19.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 4,
     "start_time_hkt": "14:00",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "超加加",
         "market_prob": 20.7,
         "market_rank": 1,
         "place_prob": 54.0,
         "fundamental_rank": 1,
         "odds": 3.9,
         "place_odds": 1.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（20.7%，獨贏3.9）；基本面參考排名第1；近6仗1勝、4次入三甲（1/7/11/3/3/2）；4檔、負135磅、評分59，麥文堅／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 13,
         "horse_name": "林寶精神",
         "market_prob": 13.2,
         "market_rank": 2,
         "place_prob": 38.6,
         "fundamental_rank": 6,
         "odds": 6.1,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.2%，獨贏6.1）；基本面參考排名第6；近6仗0勝、2次入三甲（5/4/2/11/4/2）；7檔、負119磅、評分43，金誠剛／廖康銘",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "喜豐年",
         "market_prob": 12.2,
         "market_rank": 3,
         "place_prob": 36.2,
         "fundamental_rank": 7,
         "odds": 6.6,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.2%，獨贏6.6）；基本面參考排名第7；近6仗0勝、0次入三甲（6/4/6/6/8/10）；1檔、負128磅、評分52，黎應揚／甘敏斯",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "加州星馳",
         "market_prob": 9.4,
         "market_rank": 4,
         "place_prob": 28.8,
         "fundamental_rank": 9,
         "odds": 8.6,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.4%，獨贏8.6）；基本面參考排名第9；近6仗0勝、0次入三甲（4/12/11/7/7/10）；3檔、負120磅、評分44，鍾易禮／告東尼；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率29%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 12,
         "horse_name": "孤風潛影",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.2,
         "fundamental_rank": 11,
         "odds": 10,
         "place_odds": 3.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第11；近6仗0勝、1次入三甲（7/3/5/7/10/11）；8檔、負120磅、評分44，紀仁安／大衛希斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率25%",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,368,658、位置池HK$1,008,400，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "超加加",
         "market_prob": 22.0,
         "market_rank": 1,
         "place_prob": 56.4,
         "fundamental_rank": 1,
         "odds": 3.7,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.0%，獨贏3.7）；基本面參考排名第1；近6仗1勝、4次入三甲（1/7/11/3/3/2）；4檔、負135磅、評分59，麥文堅／姚本輝；落飛標籤無明顯變化（參考點13:36至今-0.49個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 13,
         "horse_name": "林寶精神",
         "market_prob": 13.3,
         "market_rank": 2,
         "place_prob": 39.1,
         "fundamental_rank": 6,
         "odds": 6.1,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.3%，獨贏6.1）；基本面參考排名第6；近6仗0勝、2次入三甲（5/4/2/11/4/2）；7檔、負119磅、評分43，金誠剛／廖康銘；落飛標籤無明顯變化（參考點13:36至今+0.07個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "喜豐年",
         "market_prob": 11.3,
         "market_rank": 3,
         "place_prob": 34.0,
         "fundamental_rank": 7,
         "odds": 7.2,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.3%，獨贏7.2）；基本面參考排名第7；近6仗0勝、0次入三甲（6/4/6/6/8/10）；1檔、負128磅、評分52，黎應揚／甘敏斯；落飛標籤無明顯變化（參考點13:36至今-1.15個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "加州星馳",
         "market_prob": 8.7,
         "market_rank": 4,
         "place_prob": 27.2,
         "fundamental_rank": 9,
         "odds": 9.3,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.7%，獨贏9.3）；基本面參考排名第9；近6仗0勝、0次入三甲（4/12/11/7/7/10）；3檔、負120磅、評分44，鍾易禮／告東尼；落飛標籤無明顯變化（參考點13:36至今+0.14個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "光年程祥",
         "market_prob": 8.5,
         "market_rank": 5,
         "place_prob": 26.5,
         "fundamental_rank": 3,
         "odds": 9.6,
         "place_odds": 3.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.5%，獨贏9.6）；基本面參考排名第3；近6仗1勝、1次入三甲（5/7/4/1/9/6）；9檔、負131磅、評分55，霍宏聲／游達榮；落飛標籤無明顯變化（參考點13:36至今+0.38個百分點）；爆冷訊號：基本面參考第3高過市場第5；入三甲概率26%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至13:53，13:56發出，距開跑3分56秒）：市場頭5同初步版有變（初步版[1, 4, 10, 12, 13]→臨場[1, 3, 4, 10, 13]）（三甲主力1號、13號、4號，冷門備選10號、3號）。初步版至今最大升幅係7號喜駿昇星（+2.35個百分點）；參考點（13:36）至今最大郁動係7號喜駿昇星（+1.61個百分點，標籤中落飛）。1號超加加獨贏3.7、市場勝率22.0%。獨贏池HK$9,145,609、位置池HK$9,150,613；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項第4場無變更。更易事項第4場「--」、第5場「--」：無退出、無後備補上、無換騎師、無負磅變更（racing.hkjc.com，13:54讀取）。全天候跑道好地，草地A賽道好地，度地儀2.72。",
       "data_as_of": "2026-12-26T13:53+08:00",
       "issued_at": "2026-12-26T13:56:03+08:00"
      }
     ],
     "race_info": "洋甘菊讓賽 1650米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 7,
      "winner_name": "喜駿昇星",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍7號喜駿昇星屬名單外（臨場排名第7、基本面參考第5、最終賠率12），頭4名：7號喜駿昇星（名單外）、1號超加加（三甲主力）、13號林寶精神（三甲主力）、10號加州星馳（冷門備選），頭3名入面1號、13號屬三甲主力（第2、3名），冷門備選10號第4、3號第9，首選1號跑第2。累計33場：三甲主力命中21場（63.6%，基線60.9%）、3+2覆蓋23場（69.7%，基線78.7%）、冷門備選2、落飛留意0、名單外10。冷門備選入三甲率18/66（27.3%），三甲主力入三甲率52/99（52.5%）。基本面與市場配對log loss差總和+10.3097（33場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.603、原始z=-3.603、修正門檻2.394、修正後p=0.0009，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期9.763勝（n=85）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 7號喜駿昇星；2: 1號超加加；3: 13號林寶精神；4: 10號加州星馳",
      "note": "冠軍7號喜駿昇星（名單外、臨場第7、T-3獨贏11、最終12，獨贏派121.50）勝出；頭4名依次7號喜駿昇星（名單外）、1號超加加（三甲主力）、13號林寶精神（三甲主力）、10號加州星馳（冷門備選）；首選1號超加加跑第2，top1未命中。臨場版log loss 2.6054、Brier 0.9674；初步版log loss 2.9874（冠軍初步排第9）；基本面參考log loss 2.9387、冠軍排第5。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回34.50（1號16.50+13號18.00）；名單互搭中位置Q 1,13派45.00（只顯示，唔計紙上）；連贏1,7同位置Q 1,7/7,13涉及名單外冠軍，唔計名單互搭。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：7號喜駿昇星中落飛（參考點13:36至13:53 +1.61個百分點）但排名第7、無逐匹投注額核實強落飛，唔入落飛留意；強落飛0匹。尾段（臨場13:53至最終賠率）：中落飛以上組別[2, 4]實際0勝對T-3預期0.175勝（n=2）；冠軍7號尾段由臨場11至最終12；最終市場log loss 2.6917 對臨場版 2.6054。註：13:57輪一組標示第4場嘅WP賠率表馬名同基線不符（幻影條目），已棄用唔入分析；最終賠率用localresults全場獨贏賠率欄。",
      "news_note": "無news_adj調整；更易事項第4場「--」，無退出/後備/換騎師。",
      "rank_prelim": 9,
      "rank_live": 7,
      "rank_correction": null,
      "rank_market": 7,
      "logloss_live": 2.605394,
      "logloss_correction": null,
      "logloss_market": 2.605394,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "超加加",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 16.5
        },
        {
         "horse_no": 13,
         "horse_name": "林寶精神",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 18.0
        },
        {
         "horse_no": 4,
         "horse_name": "喜豐年",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 10,
         "horse_name": "加州星馳",
         "rank": 4,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "光年程祥",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          1,
          13
         ],
         "names": [
          "超加加",
          "林寶精神"
         ],
         "div": 45.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 34.5,
        "payout_total": 34.5,
        "net": -65.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 5,
     "start_time_hkt": "14:30",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "千杯不醉",
         "market_prob": 15.7,
         "market_rank": 1,
         "place_prob": 44.0,
         "fundamental_rank": 1,
         "odds": 5.2,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（15.7%，獨贏5.2）；基本面參考排名第1；近6仗0勝、3次入三甲（2/2/8/3/8/8）；8檔、負135磅、評分60，黎應揚／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "晨曦鳳凰",
         "market_prob": 14.8,
         "market_rank": 2,
         "place_prob": 42.2,
         "fundamental_rank": 3,
         "odds": 5.5,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.8%，獨贏5.5）；基本面參考排名第3；近3仗0勝、1次入三甲（4/9/2）；4檔、負128磅、評分53，何澤堯／伍鵬志",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "時尚風靡",
         "market_prob": 13.4,
         "market_rank": 3,
         "place_prob": 38.8,
         "fundamental_rank": 2,
         "odds": 6.1,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.4%，獨贏6.1）；基本面參考排名第2；近1仗0勝、1次入三甲（3）；3檔、負127磅、評分52，潘明輝／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "錶之萬里",
         "market_prob": 11.8,
         "market_rank": 4,
         "place_prob": 35.1,
         "fundamental_rank": 5,
         "odds": 6.9,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第4（11.8%，獨贏6.9）；基本面參考排名第5；近績欄空白（初出/未有往績顯示），基本面資料較少；6檔、負127磅、評分52，杜苑欣／呂健威；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率35%",
         "risk": "往績資料少，信心受限"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "王者無雙",
         "market_prob": 10.4,
         "market_rank": 5,
         "place_prob": 31.6,
         "fundamental_rank": 7,
         "odds": 7.8,
         "place_odds": 3.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.4%，獨贏7.8）；基本面參考排名第7；近2仗0勝、0次入三甲（5/9）；1檔、負127磅、評分52，麥文堅／文家良；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率32%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,201,010、位置池HK$954,039，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "千杯不醉",
         "market_prob": 26.3,
         "market_rank": 1,
         "place_prob": 63.7,
         "fundamental_rank": 1,
         "odds": 2.8,
         "place_odds": 1.3,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（26.3%，獨贏2.8）；基本面參考排名第1；近6仗0勝、3次入三甲（2/2/8/3/8/8）；8檔、負135磅、評分60，黎應揚／廖康銘；落飛標籤中落飛（參考點14:05至今+9.92個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "晨曦鳳凰",
         "market_prob": 11.3,
         "market_rank": 2,
         "place_prob": 34.7,
         "fundamental_rank": 3,
         "odds": 6.5,
         "place_odds": 1.9,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.3%，獨贏6.5）；基本面參考排名第3；近3仗0勝、1次入三甲（4/9/2）；4檔、負128磅、評分53，何澤堯／伍鵬志；落飛標籤退熱（參考點14:05至今-4.14個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 3,
         "horse_no": 4,
         "horse_name": "錶之萬里",
         "market_prob": 10.1,
         "market_rank": 3,
         "place_prob": 31.4,
         "fundamental_rank": 5,
         "odds": 7.3,
         "place_odds": 2.3,
         "steam_label": "退熱",
         "confidence": "低",
         "reason": "三甲主力：市場排名第3（10.1%，獨贏7.3）；基本面參考排名第5；近績資料有限；6檔、負127磅、評分52，杜苑欣／呂健威；落飛標籤退熱（參考點14:05至今-2.15個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 14,
         "horse_name": "神箭",
         "market_prob": 9.2,
         "market_rank": 4,
         "place_prob": 29.0,
         "fundamental_rank": 8,
         "odds": 8.0,
         "place_odds": 2.5,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.2%，獨贏8.0）；基本面參考排名第8；近6仗0勝、1次入三甲（2/7/5/9/11/8）；10檔、負120磅、評分45，田泰安／桂福特；落飛標籤輕微受注（參考點14:05至今+1.01個百分點）；爆冷訊號：入三甲概率29%唔低",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 12,
         "horse_name": "皇龍天將",
         "market_prob": 7.6,
         "market_rank": 5,
         "place_prob": 24.4,
         "fundamental_rank": 12,
         "odds": 9.7,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.6%，獨贏9.7）；基本面參考排名第12；近4仗0勝、0次入三甲（9/6/4/4）；5檔、負123磅、評分48，蔡明紹／姚本輝；落飛標籤無明顯變化（參考點14:05至今-0.86個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至14:22，14:36發出，距開跑-363秒（負數即開跑後遲發，見遲發披露））：市場頭5同初步版有變（初步版[1, 2, 4, 5, 9]→臨場[1, 2, 4, 12, 14]）（三甲主力1號、2號、4號，冷門備選14號、12號）。初步版至今最大升幅係1號千杯不醉（+10.65個百分點）；參考點（14:05）至今最大郁動係1號千杯不醉（+9.92個百分點，標籤中落飛）。1號千杯不醉獨贏2.8、市場勝率26.3%。獨贏池HK$9,620,359、位置池HK$8,401,284；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項第5場無變更。更易事項第5場「--」、第6場「--」：無退出、無後備補上、無換騎師、無負磅變更（racing.hkjc.com，14:25讀取）。草地A賽道好地，度地儀2.72。遲發披露：快照頁面14:22（T-8）讀取14:23，但瀏覽器回報延至14:34先到，臨場版開跑後先發出，名單只用開跑前快照計算，發出時未讀第5場賽果；margin為負數，喺全日總結披露並調整時間預算。",
       "data_as_of": "2026-12-26T14:22+08:00",
       "issued_at": "2026-12-26T14:36:03+08:00"
      }
     ],
     "race_info": "冬青讓賽 1200米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 14,
      "winner_name": "神箭",
      "winner_group": "longshot2",
      "winner_group_label": "冷門備選",
      "structural": "冠軍14號神箭屬冷門備選（臨場排名第4、基本面參考第8、最終賠率7.4），頭4名：14號神箭（冷門備選）、4號錶之萬里（三甲主力）、9號王者無雙（名單外）、3號祥勝將鋒（名單外），三甲主力4號第2、1號第10、2號第7，冷門備選12號第5，首選1號未入頭4。累計34場：三甲主力命中21場（61.8%，基線60.9%）、3+2覆蓋24場（70.6%，基線78.7%）、冷門備選3、落飛留意0、名單外10。冷門備選入三甲率19/68（27.9%），三甲主力入三甲率53/102（52.0%）。基本面與市場配對log loss差總和+11.0890（34場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.826、原始z=-3.826、修正門檻2.394、修正後p=0.0004，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期10.068勝（n=89）。臨場版遲發（快照14:22、發出14:36、margin -363秒）已披露，名單用開跑前快照。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 14號神箭；2: 4號錶之萬里；3: 9號王者無雙；4: 3號祥勝將鋒",
      "note": "冠軍14號神箭（冷門備選、臨場第4、快照獨贏8.0、最終7.4，獨贏派74.50）勝出；頭4名依次14號神箭（冷門備選）、4號錶之萬里（三甲主力）、9號王者無雙（名單外）、3號祥勝將鋒（名單外）；首選1號千杯不醉跑第10，top1未命中。臨場版log loss 2.3845、Brier 0.9416；初步版log loss 2.6024（冠軍初步排第8）；基本面參考log loss 3.1637、冠軍排第8。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回74.50、位置回46.50（14號25.50+4號21.00）；名單互搭中連贏4,14派194.00同位置Q 4,14派74.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：1號千杯不醉中落飛（參考點14:05至14:22 +9.92個百分點）跑第10；強落飛0匹（無逐匹投注額）。尾段（快照14:22至最終賠率）：中落飛以上組別[3, 4, 9, 12]實際0勝對快照預期0.305勝（n=4）；冠軍14號尾段由快照8.0至最終7.4；最終市場log loss 2.2004 對臨場版 2.3845。",
      "news_note": "無news_adj調整；更易事項第5場「--」，無退出/後備/換騎師。臨場版遲發margin -363秒已披露。",
      "rank_prelim": 8,
      "rank_live": 4,
      "rank_correction": null,
      "rank_market": 4,
      "logloss_live": 2.38449,
      "logloss_correction": null,
      "logloss_market": 2.38449,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "千杯不醉",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "晨曦鳳凰",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 4,
         "horse_name": "錶之萬里",
         "rank": 3,
         "pos": 2,
         "win_div": null,
         "pla_div": 21.0
        },
        {
         "horse_no": 14,
         "horse_name": "神箭",
         "rank": 4,
         "pos": 1,
         "win_div": 74.5,
         "pla_div": 25.5
        },
        {
         "horse_no": 12,
         "horse_name": "皇龍天將",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          4,
          14
         ],
         "names": [
          "錶之萬里",
          "神箭"
         ],
         "div": 194.0
        },
        {
         "type": "QPL",
         "horses": [
          4,
          14
         ],
         "names": [
          "錶之萬里",
          "神箭"
         ],
         "div": 74.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 74.5,
        "payout_pla": 46.5,
        "payout_total": 121.0,
        "net": 21.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 6,
     "start_time_hkt": "15:00",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "八玲瓏",
         "market_prob": 29.0,
         "market_rank": 1,
         "place_prob": 67.8,
         "fundamental_rank": 1,
         "odds": 2.8,
         "place_odds": 1.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（29.0%，獨贏2.8）；基本面參考排名第1；近5仗1勝、3次入三甲（2/1/8/9/3）；3檔、負135磅、評分59，艾兆禮／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "非凡節拍",
         "market_prob": 11.1,
         "market_rank": 2,
         "place_prob": 34.7,
         "fundamental_rank": 10,
         "odds": 7.3,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.1%，獨贏7.3）；基本面參考排名第10；近1仗0勝、0次入三甲（4）；8檔、負128磅、評分52，黃智弘／沈集成",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "太康銘耀",
         "market_prob": 10.3,
         "market_rank": 3,
         "place_prob": 32.4,
         "fundamental_rank": 3,
         "odds": 7.9,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "三甲主力：市場排名第3（10.3%，獨贏7.9）；基本面參考排名第3；近績欄空白（初出/未有往績顯示），基本面資料較少；1檔、負128磅、評分52，麥文堅／廖康銘",
         "risk": "往績資料少，信心受限"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "砂漿麒星",
         "market_prob": 9.8,
         "market_rank": 4,
         "place_prob": 31.0,
         "fundamental_rank": 2,
         "odds": 8.3,
         "place_odds": 2.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.8%，獨贏8.3）；基本面參考排名第2；近6仗1勝、3次入三甲（11/5/2/2/1/7）；5檔、負129磅、評分53，鍾易禮／告東尼；爆冷訊號：基本面參考第2高過市場第4；入三甲概率31%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 14,
         "horse_name": "小魔怪",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 24.2,
         "fundamental_rank": 12,
         "odds": 11,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第12；近6仗0勝、1次入三甲（9/7/5/2/5/11）；2檔、負121磅、評分45，杜苑欣／巫偉傑；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率24%",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,006,950、位置池HK$758,590，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "八玲瓏",
         "market_prob": 27.0,
         "market_rank": 1,
         "place_prob": 65.0,
         "fundamental_rank": 1,
         "odds": 3.0,
         "place_odds": 1.5,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.0%，獨贏3.0）；基本面參考排名第1；近5仗1勝、3次入三甲（2/1/8/9/3）；3檔、負135磅、評分59，艾兆禮／蔡約翰；落飛標籤退熱（參考點初步版10:20至今-2.05個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "非凡節拍",
         "market_prob": 12.5,
         "market_rank": 2,
         "place_prob": 37.8,
         "fundamental_rank": 10,
         "odds": 6.5,
         "place_odds": 2.5,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.5%，獨贏6.5）；基本面參考排名第10；近1仗0勝、0次入三甲（4）；8檔、負128磅、評分52，黃智弘／沈集成；落飛標籤輕微受注（參考點初步版10:20至今+1.32個百分點）",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "太康銘耀",
         "market_prob": 11.4,
         "market_rank": 3,
         "place_prob": 35.1,
         "fundamental_rank": 3,
         "odds": 7.1,
         "place_odds": 2.5,
         "steam_label": "輕微受注",
         "confidence": "低",
         "reason": "三甲主力：市場排名第3（11.4%，獨贏7.1）；基本面參考排名第3；近績資料有限；1檔、負128磅、評分52，麥文堅／廖康銘；落飛標籤輕微受注（參考點初步版10:20至今+1.11個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 14,
         "horse_name": "小魔怪",
         "market_prob": 8.9,
         "market_rank": 4,
         "place_prob": 28.4,
         "fundamental_rank": 12,
         "odds": 9.1,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.9%，獨贏9.1）；基本面參考排名第12；近6仗0勝、1次入三甲（9/7/5/2/5/11）；2檔、負121磅、評分45，杜苑欣／巫偉傑；落飛標籤中落飛（參考點初步版10:20至今+1.51個百分點）；爆冷訊號：入三甲概率28%唔低；落飛標籤中落飛",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "維德天下",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 26.1,
         "fundamental_rank": 8,
         "odds": 10,
         "place_odds": 6.4,
         "steam_label": "中落飛",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第8；近績資料有限；9檔、負128磅、評分52，田泰安／桂福特；落飛標籤中落飛（參考點初步版10:20至今+5.19個百分點）；爆冷訊號：入三甲概率26%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至14:52，15:01發出，距開跑-102秒（負數即開跑後遲發，見遲發披露））：市場頭5同初步版有變（初步版[1, 3, 6, 7, 14]→臨場[1, 6, 7, 9, 14]）（三甲主力1號、6號、7號，冷門備選14號、9號）。初步版至今最大升幅係9號維德天下（+5.19個百分點）；參考點（初步版10:20）至今最大郁動係9號維德天下（+5.19個百分點，標籤中落飛）。1號八玲瓏獨贏3.0、市場勝率27.0%。獨贏池HK$9,093,471、位置池HK$8,449,006；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項第6場無變更。更易事項第6場「--」、第7場「--」：無退出、無後備補上、無換騎師、無負磅變更（racing.hkjc.com，14:56讀取）。草地A賽道好地，度地儀2.72。遲發披露：快照頁面14:52（T-8）讀取14:53，瀏覽器回報15:01先到，臨場版開跑後發出，名單只用開跑前快照，發出時未讀第6場賽果；14:36一組標示第6場嘅賠率表馬名同基線不符（幻影條目）已棄用，故落飛參考點用初步版賠率。margin為負數，全日總結披露。",
       "data_as_of": "2026-12-26T14:52+08:00",
       "issued_at": "2026-12-26T15:01:42+08:00"
      }
     ],
     "race_info": "冬青讓賽 1200米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 1,
      "winner_name": "八玲瓏",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍1號八玲瓏屬三甲主力（臨場排名第1、基本面參考第1、最終賠率3.6），頭4名：1號八玲瓏（三甲主力）、7號太康銘耀（三甲主力）、6號非凡節拍（三甲主力）、10號溫暖旋風（名單外），頭3名全屬三甲主力，冷門備選14號第5、9號第11，首選命中。累計35場：三甲主力命中22場（62.9%，基線60.9%）、3+2覆蓋25場（71.4%，基線78.7%）、冷門備選3、落飛留意0、名單外10。冷門備選入三甲率19/70（27.1%），三甲主力入三甲率56/105（53.3%）。基本面與市場配對log loss差總和+10.7679（35場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.628、原始z=-3.628、修正門檻2.394、修正後p=0.0009，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計8.5勝對預期10.237勝（n=92）。臨場版遲發（快照14:52、發出15:01、margin -102秒）已披露，名單用開跑前快照。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 1號八玲瓏；2: 7號太康銘耀；3: 6號非凡節拍；4: 10號溫暖旋風",
      "note": "冠軍1號八玲瓏（三甲主力、臨場第1、快照獨贏3.0、最終3.6，獨贏派36.00）勝出，首選命中；頭4名依次1號八玲瓏（三甲主力）、7號太康銘耀（三甲主力）、6號非凡節拍（三甲主力）、10號溫暖旋風（名單外）。臨場版log loss 1.3098、Brier 0.5918；初步版log loss 1.2366（冠軍初步排第1）；基本面參考log loss 0.9887、冠軍排第1。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回36.00、位置回57.00（1號15.00+7號19.00+6號23.00）；名單互搭中連贏1,7派92.00同位置Q三組1,7派41.00、1,6派49.00、6,7派59.50（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤（參考點初步版賠率，因14:36幻影表棄用）：14號小魔怪、9號維德天下中落飛，分別跑第5、11；強落飛0匹。尾段（快照14:52至最終賠率）：中落飛以上組別[7, 10, 11]實際0勝對快照預期0.169勝（n=3）；冠軍1號尾段由快照3.0至最終3.6；最終市場log loss 1.4818 對臨場版 1.3098。",
      "news_note": "無news_adj調整；更易事項第6場「--」，無退出/後備/換騎師。臨場版遲發margin -102秒已披露。",
      "rank_prelim": 1,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.309782,
      "logloss_correction": null,
      "logloss_market": 1.309782,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "八玲瓏",
         "rank": 1,
         "pos": 1,
         "win_div": 36.0,
         "pla_div": 15.0
        },
        {
         "horse_no": 6,
         "horse_name": "非凡節拍",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 23.0
        },
        {
         "horse_no": 7,
         "horse_name": "太康銘耀",
         "rank": 3,
         "pos": 2,
         "win_div": null,
         "pla_div": 19.0
        },
        {
         "horse_no": 14,
         "horse_name": "小魔怪",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "維德天下",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          1,
          7
         ],
         "names": [
          "八玲瓏",
          "太康銘耀"
         ],
         "div": 92.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          7
         ],
         "names": [
          "八玲瓏",
          "太康銘耀"
         ],
         "div": 41.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          6
         ],
         "names": [
          "八玲瓏",
          "非凡節拍"
         ],
         "div": 49.0
        },
        {
         "type": "QPL",
         "horses": [
          6,
          7
         ],
         "names": [
          "非凡節拍",
          "太康銘耀"
         ],
         "div": 59.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 36.0,
        "payout_pla": 57.0,
        "payout_total": 93.0,
        "net": -7.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 7,
     "start_time_hkt": "15:35",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "安泰",
         "market_prob": 15.4,
         "market_rank": 1,
         "place_prob": 42.5,
         "fundamental_rank": 6,
         "odds": 5.2,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（15.4%，獨贏5.2）；基本面參考排名第6；近6仗0勝、1次入三甲（4/13/8/10/2/9）；2檔、負121磅、評分66，艾兆禮／蔡約翰",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "泰坦",
         "market_prob": 11.1,
         "market_rank": 2,
         "place_prob": 32.6,
         "fundamental_rank": 12,
         "odds": 7.2,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.1%，獨贏7.2）；基本面參考排名第12；近6仗0勝、1次入三甲（5/9/5/3/7/13）；7檔、負124磅、評分69，奧爾民／游達榮",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "滿心星",
         "market_prob": 9.8,
         "market_rank": 3,
         "place_prob": 29.1,
         "fundamental_rank": 1,
         "odds": 8.2,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.8%，獨贏8.2）；基本面參考排名第1；近6仗1勝、2次入三甲（1/11/5/3/5/4）；5檔、負135磅、評分80，麥文堅／方嘉柏",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "哪吒",
         "market_prob": 9.2,
         "market_rank": 4,
         "place_prob": 27.6,
         "fundamental_rank": 10,
         "odds": 8.7,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.2%，獨贏8.7）；基本面參考排名第10；近6仗0勝、2次入三甲（2/9/7/2/9/5）；13檔、負119磅、評分64，潘明輝／賀賢；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率28%",
         "risk": "基本面參考只排第10，同市場睇法有分歧；13檔偏外，沙田外檔要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "暴風之子",
         "market_prob": 8.4,
         "market_rank": 5,
         "place_prob": 25.6,
         "fundamental_rank": 8,
         "odds": 9.5,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.4%，獨贏9.5）；基本面參考排名第8；近6仗1勝、2次入三甲（3/5/11/13/11/1）；3檔、負119磅、評分64，黃寶妮／徐雨石；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$880,703、位置池HK$587,608，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "安泰",
         "market_prob": 20.2,
         "market_rank": 1,
         "place_prob": 52.6,
         "fundamental_rank": 6,
         "odds": 4.0,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（20.2%，獨贏4.0）；基本面參考排名第6；近6仗0勝、1次入三甲（4/13/8/10/2/9）；2檔、負121磅、評分66，艾兆禮／蔡約翰；落飛標籤中落飛（參考點15:00至今+11.97個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "滿心星",
         "market_prob": 10.0,
         "market_rank": 2,
         "place_prob": 30.1,
         "fundamental_rank": 1,
         "odds": 8.1,
         "place_odds": 1.5,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（10.0%，獨贏8.1）；基本面參考排名第1；近6仗1勝、2次入三甲（1/11/5/3/5/4）；5檔、負135磅、評分80，麥文堅／方嘉柏；落飛標籤退熱（參考點15:00至今-6.32個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "皇龍飛將",
         "market_prob": 9.9,
         "market_rank": 3,
         "place_prob": 29.8,
         "fundamental_rank": 11,
         "odds": 8.2,
         "place_odds": 4.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.9%，獨贏8.2）；基本面參考排名第11；近6仗0勝、1次入三甲（10/11/3/14/12/8）；6檔、負126磅、評分71，蔡明紹／姚本輝；落飛標籤無明顯變化（參考點15:00至今-0.93個百分點）",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 1,
         "horse_name": "華麗再勝",
         "market_prob": 9.0,
         "market_rank": 4,
         "place_prob": 27.4,
         "fundamental_rank": 3,
         "odds": 9.0,
         "place_odds": 2.7,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.0%，獨贏9.0）；基本面參考排名第3；近6仗0勝、0次入三甲（4/9/5/5/8/10）；1檔、負135磅、評分80，黎應揚／沈集成；落飛標籤退熱（參考點15:00至今-6.96個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率27%唔低",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "泰坦",
         "market_prob": 8.5,
         "market_rank": 5,
         "place_prob": 26.2,
         "fundamental_rank": 12,
         "odds": 9.5,
         "place_odds": 3.8,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.5%，獨贏9.5）；基本面參考排名第12；近6仗0勝、1次入三甲（5/9/5/3/7/13）；7檔、負124磅、評分69，奧爾民／游達榮；落飛標籤中落飛（參考點15:00至今+6.41個百分點）；爆冷訊號：入三甲概率26%唔低；落飛標籤中落飛",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至15:25，15:27發出，距開跑470秒（負數即開跑後遲發，見遲發披露））：市場頭5同初步版有變（初步版[2, 5, 7, 10, 11]→臨場[1, 2, 3, 5, 7]）（三甲主力7號、2號、3號，冷門備選1號、5號）。初步版至今最大升幅係7號安泰（+4.79個百分點）；參考點（15:00）至今最大郁動係7號安泰（+11.97個百分點，標籤中落飛）。7號安泰獨贏4.0、市場勝率20.2%。獨贏池HK$8,634,424、位置池HK$7,816,486；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名13/13同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項第7場8號將負121磅。更易事項第7場：8號開心宇宙將負121磅（26/12 15:16公佈，基線120磅，WP頁15:18仍顯示120）；第8場「--」。無退出、無後備補上、無換騎師（racing.hkjc.com，15:21讀取）。全天候跑道好地，草地A賽道好地，度地儀2.72。賠率並列：10.0倍12號、13號（排名6/7）。",
       "data_as_of": "2026-12-26T15:25+08:00",
       "issued_at": "2026-12-26T15:27:09+08:00"
      }
     ],
     "race_info": "長春藤讓賽 1650米 第三班",
     "runners_count": 13,
     "review": {
      "winner_horse_no": 9,
      "winner_name": "榮利雙收",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍9號榮利雙收屬名單外（臨場排名第11、基本面參考第7、最終賠率12.0），頭4名：9號榮利雙收（名單外）、10號暴風之子（名單外）、5號泰坦（冷門備選）、2號滿心星（三甲主力）；名單馬名次：7號第7、2號第4、3號第9、1號第5、5號第3。累計36場：三甲主力命中22場（61.1%，基線60.9%）、3+2覆蓋25場（69.4%，基線78.7%）、冷門備選3、落飛留意0、名單外11。冷門備選入三甲率20/72（27.8%），三甲主力入三甲率56/108（51.9%）。基本面與市場配對log loss差總和+10.2875（36場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.351、原始z=-3.351、修正門檻2.394、修正後p=0.0024，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計9.5勝對預期10.552勝（n=97）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 9號榮利雙收；2: 10號暴風之子；3: 5號泰坦；4: 2號滿心星；5: 1號華麗再勝；6: 12號奮鬥心；7: 7號安泰；8: 6號勁勇皇駒；9: 3號皇龍飛將；10: 4號專業大師；11: 11號哪吒；12: 8號開心宇宙；13: 13號精明選擇",
      "note": "冠軍9號榮利雙收（名單外、臨場第11、快照獨贏22、最終12.0，獨贏派123.50）勝出；頭4名依次9號榮利雙收（名單外）、10號暴風之子（名單外）、5號泰坦（冷門備選）、2號滿心星（三甲主力）。名單馬名次：7號第7、2號第4、3號第9、1號第5、5號第3。臨場版log loss 3.3038、Brier 1.0295；初步版log loss 3.2653（冠軍初步排第12）；基本面參考log loss 2.8233、冠軍排第7。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回24.50；名單互搭無中連贏；位置Q無名單互搭命中（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[5, 7, 12, 13]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照15:25至最終賠率）：中落飛以上組別[5, 6, 9, 10, 13]實際1勝對快照預期0.315勝（n=5）；冠軍9號尾段由快照22至最終12.0；最終市場log loss 2.6887 對臨場版 3.3038。",
      "news_note": "無news_adj調整；更易事項第7場8號開心宇宙將負121磅，無退出/後備/換騎師。",
      "rank_prelim": 12,
      "rank_live": 11,
      "rank_correction": null,
      "rank_market": 11,
      "logloss_live": 3.303753,
      "logloss_correction": null,
      "logloss_market": 3.303753,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 7,
         "horse_name": "安泰",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "滿心星",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "皇龍飛將",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "華麗再勝",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "泰坦",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 24.5
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 24.5,
        "payout_total": 24.5,
        "net": -75.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 8,
     "start_time_hkt": "16:05",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "阿米之光",
         "market_prob": 24.1,
         "market_rank": 1,
         "place_prob": 60.3,
         "fundamental_rank": 4,
         "odds": 3.4,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "三甲主力：市場排名第1（24.1%，獨贏3.4）；基本面參考排名第4；近績欄空白（初出/未有往績顯示），基本面資料較少；1檔、負127磅、評分72，梁家俊／甘敏斯",
         "risk": "往績資料少，信心受限"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "㩒住贏",
         "market_prob": 11.9,
         "market_rank": 2,
         "place_prob": 35.9,
         "fundamental_rank": 3,
         "odds": 6.9,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.9%，獨贏6.9）；基本面參考排名第3；近5仗1勝、3次入三甲（9/14/3/2/1）；8檔、負126磅、評分71，杜苑欣／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "好好戀愛",
         "market_prob": 11.7,
         "market_rank": 3,
         "place_prob": 35.5,
         "fundamental_rank": 1,
         "odds": 7.0,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.7%，獨贏7.0）；基本面參考排名第1；近6仗1勝、2次入三甲（4/7/3/1/7/7）；3檔、負135磅、評分80，何澤堯／方嘉柏",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "好評如潮",
         "market_prob": 11.7,
         "market_rank": 4,
         "place_prob": 35.5,
         "fundamental_rank": 5,
         "odds": 7.0,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.7%，獨贏7.0）；基本面參考排名第5；近6仗0勝、2次入三甲（3/7/3/6/6/8）；10檔、負131磅、評分76，潘明輝／鄭俊偉；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率35%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 14,
         "horse_name": "祥勝鷹駒",
         "market_prob": 10.4,
         "market_rank": 5,
         "place_prob": 32.0,
         "fundamental_rank": 2,
         "odds": 7.9,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.4%，獨贏7.9）；基本面參考排名第2；近3仗1勝、2次入三甲（7/1/2）；9檔、負116磅、評分61，艾兆禮／游達榮；爆冷訊號：基本面參考第2高過市場第5；入三甲概率32%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$716,006、位置池HK$434,107，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。 並列提示：[(1, 2, 3)] 市場概率並列（同獨贏賠率），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "阿米之光",
         "market_prob": 22.1,
         "market_rank": 1,
         "place_prob": 57.0,
         "fundamental_rank": 4,
         "odds": 3.7,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "低",
         "reason": "三甲主力：市場排名第1（22.1%，獨贏3.7）；基本面參考排名第4；近績資料有限；1檔、負127磅、評分72，梁家俊／甘敏斯；落飛標籤無明顯變化（參考點15:20至今+0.10個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "好好戀愛",
         "market_prob": 13.0,
         "market_rank": 2,
         "place_prob": 38.5,
         "fundamental_rank": 1,
         "odds": 6.3,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.0%，獨贏6.3）；基本面參考排名第1；近6仗1勝、2次入三甲（4/7/3/1/7/7）；3檔、負135磅、評分80，何澤堯／方嘉柏；落飛標籤無明顯變化（參考點15:20至今-0.36個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "㩒住贏",
         "market_prob": 12.4,
         "market_rank": 3,
         "place_prob": 37.0,
         "fundamental_rank": 3,
         "odds": 6.6,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.4%，獨贏6.6）；基本面參考排名第3；近5仗1勝、3次入三甲（9/14/3/2/1）；8檔、負126磅、評分71，杜苑欣／羅富全；落飛標籤無明顯變化（參考點15:20至今-0.33個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 14,
         "horse_name": "祥勝鷹駒",
         "market_prob": 12.0,
         "market_rank": 4,
         "place_prob": 36.1,
         "fundamental_rank": 2,
         "odds": 6.8,
         "place_odds": 1.3,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.0%，獨贏6.8）；基本面參考排名第2；近3仗1勝、2次入三甲（7/1/2）；9檔、負116磅、評分61，艾兆禮／游達榮；落飛標籤輕微受注（參考點15:20至今+1.18個百分點）；爆冷訊號：基本面參考第2高過市場第4；入三甲概率36%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "好評如潮",
         "market_prob": 11.2,
         "market_rank": 5,
         "place_prob": 34.0,
         "fundamental_rank": 5,
         "odds": 7.3,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（11.2%，獨贏7.3）；基本面參考排名第5；近6仗0勝、2次入三甲（3/7/3/6/6/8）；10檔、負131磅、評分76，潘明輝／鄭俊偉；落飛標籤無明顯變化（參考點15:20至今-0.26個百分點）；爆冷訊號：入三甲概率34%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至15:54，16:01發出，距開跑239秒（負數即開跑後遲發，見遲發披露））：市場頭5名單同初步版相同（三甲主力4號、1號、5號，冷門備選14號、2號）。初步版至今最大升幅係14號祥勝鷹駒（+1.65個百分點）；參考點（15:20）至今最大郁動係14號祥勝鷹駒（+1.18個百分點，標籤輕微受注）。4號阿米之光獨贏3.7、市場勝率22.1%。獨贏池HK$6,438,483、位置池HK$7,028,300；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項第8場7號119磅、14號117磅。更易事項第8場：7號八拾加八將負119磅、14號祥勝鷹駒將負117磅（26/12 15:48公佈；WP頁15:54負磅欄顯示7號121、14號116）；第9場「--」。無退出、無後備補上、無換騎師（racing.hkjc.com，15:56讀取）。草地A賽道好地，度地儀2.72。賠率並列：36.0倍6號、10號（排名13/14）；26.0倍8號、11號（排名10/11）。",
       "data_as_of": "2026-12-26T15:54+08:00",
       "issued_at": "2026-12-26T16:01:00+08:00"
      }
     ],
     "race_info": "香港聖約翰救傷隊110周年紀念盃（讓賽） 1000米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 3,
      "winner_name": "領創優勢",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍3號領創優勢屬名單外（臨場排名第7、基本面參考第7、最終賠率6.8），頭4名：3號領創優勢（名單外）、11號青春飛馳（名單外）、4號阿米之光（三甲主力）、2號好評如潮（冷門備選）；名單馬名次：4號第3、1號第7、5號第8、14號第14、2號第4。累計37場：三甲主力命中22場（59.5%，基線60.9%）、3+2覆蓋25場（67.6%，基線78.7%）、冷門備選3、落飛留意0、名單外12。冷門備選入三甲率20/74（27.0%），三甲主力入三甲率57/111（51.4%）。基本面與市場配對log loss差總和+10.0568（37場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.232、原始z=-3.232、修正門檻2.394、修正後p=0.0037，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計10.5勝對預期10.828勝（n=100）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 3號領創優勢；2: 11號青春飛馳；3: 4號阿米之光；4: 2號好評如潮；5: 13號超力量；6: 8號安路；7: 1號好好戀愛；8: 5號㩒住贏；9: 10號嶺翰英雄；10: 9號神衝萬里；11: 7號八拾加八；12: 12號滬上金尊；13: 6號叻叻熊；14: 14號祥勝鷹駒",
      "note": "冠軍3號領創優勢（名單外、臨場第7、快照獨贏19、最終6.8，獨贏派68.00）勝出；頭4名依次3號領創優勢（名單外）、11號青春飛馳（名單外）、4號阿米之光（三甲主力）、2號好評如潮（冷門備選）。名單馬名次：4號第3、1號第7、5號第8、14號第14、2號第4。臨場版log loss 3.1444、Brier 1.0321；初步版log loss 3.4556（冠軍初步排第10）；基本面參考log loss 2.9137、冠軍排第7。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回20.50；名單互搭無中連贏；位置Q無名單互搭命中（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照15:54至最終賠率）：中落飛以上組別[2, 3, 14]實際1勝對快照預期0.276勝（n=3）；冠軍3號尾段由快照19至最終6.8；最終市場log loss 2.1159 對臨場版 3.1444。",
      "news_note": "無news_adj調整；更易事項第8場7號119磅、14號117磅，無退出/後備/換騎師。",
      "rank_prelim": 10,
      "rank_live": 7,
      "rank_correction": null,
      "rank_market": 7,
      "logloss_live": 3.144418,
      "logloss_correction": null,
      "logloss_market": 3.144418,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 4,
         "horse_name": "阿米之光",
         "rank": 1,
         "pos": 3,
         "win_div": null,
         "pla_div": 20.5
        },
        {
         "horse_no": 1,
         "horse_name": "好好戀愛",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "㩒住贏",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 14,
         "horse_name": "祥勝鷹駒",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "好評如潮",
         "rank": 5,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 20.5,
        "payout_total": 20.5,
        "net": -79.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 9,
     "start_time_hkt": "16:35",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "牽旺富星",
         "market_prob": 24.5,
         "market_rank": 1,
         "place_prob": 61.3,
         "fundamental_rank": 2,
         "odds": 3.3,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.5%，獨贏3.3）；基本面參考排名第2；近1仗0勝、1次入三甲（2）；6檔、負129磅、評分54，梁家俊／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "八仟好運",
         "market_prob": 14.5,
         "market_rank": 2,
         "place_prob": 42.4,
         "fundamental_rank": 1,
         "odds": 5.6,
         "place_odds": 1.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.5%，獨贏5.6）；基本面參考排名第1；近6仗1勝、3次入三甲（2/11/8/4/2/1）；8檔、負135磅、評分60，艾兆禮／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "幸運多彩",
         "market_prob": 13.5,
         "market_rank": 3,
         "place_prob": 40.1,
         "fundamental_rank": 6,
         "odds": 6.0,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.5%，獨贏6.0）；基本面參考排名第6；近6仗0勝、0次入三甲（4/6/10/8/11/8）；1檔、負132磅、評分57，麥文堅／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 13,
         "horse_name": "久久為軍",
         "market_prob": 8.7,
         "market_rank": 4,
         "place_prob": 27.6,
         "fundamental_rank": 8,
         "odds": 9.3,
         "place_odds": 2.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.7%，獨贏9.3）；基本面參考排名第8；近6仗1勝、2次入三甲（3/1/4/7/6/10）；10檔、負120磅、評分45，鍾易禮／告東尼；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率28%",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "盈妮威楓",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.9,
         "fundamental_rank": 5,
         "odds": 10,
         "place_odds": 3.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第5；近5仗0勝、2次入三甲（4/2/2/8/10）；13檔、負124磅、評分49，紀仁安／姚本輝；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "13檔偏外，沙田外檔要蝕位"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$771,243、位置池HK$538,653，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "牽旺富星",
         "market_prob": 23.6,
         "market_rank": 1,
         "place_prob": 60.8,
         "fundamental_rank": 2,
         "odds": 3.3,
         "place_odds": 1.6,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.6%，獨贏3.3）；基本面參考排名第2；近1仗0勝、1次入三甲（2）；6檔、負129磅、評分54，梁家俊／羅富全；落飛標籤退熱（參考點15:55至今-2.82個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "幸運多彩",
         "market_prob": 17.7,
         "market_rank": 2,
         "place_prob": 50.3,
         "fundamental_rank": 6,
         "odds": 4.4,
         "place_odds": 2.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（17.7%，獨贏4.4）；基本面參考排名第6；近6仗0勝、0次入三甲（4/6/10/8/11/8）；1檔、負132磅、評分57，麥文堅／游達榮；落飛標籤輕微受注（參考點15:55至今+0.99個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "八仟好運",
         "market_prob": 16.6,
         "market_rank": 3,
         "place_prob": 47.9,
         "fundamental_rank": 1,
         "odds": 4.7,
         "place_odds": 2.2,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（16.6%，獨贏4.7）；基本面參考排名第1；近6仗1勝、3次入三甲（2/11/8/4/2/1）；8檔、負135磅、評分60，艾兆禮／蔡約翰；落飛標籤輕微受注（參考點15:55至今+1.41個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 13,
         "horse_name": "久久為軍",
         "market_prob": 8.4,
         "market_rank": 4,
         "place_prob": 27.2,
         "fundamental_rank": 8,
         "odds": 9.3,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.4%，獨贏9.3）；基本面參考排名第8；近6仗1勝、2次入三甲（3/1/4/7/6/10）；10檔、負120磅、評分45，鍾易禮／告東尼；落飛標籤無明顯變化（參考點15:55至今-0.73個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "盈妮威楓",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 26.7,
         "fundamental_rank": 5,
         "odds": 9.5,
         "place_odds": 1.6,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏9.5）；基本面參考排名第5；近5仗0勝、2次入三甲（4/2/2/8/10）；13檔、負124磅、評分49，紀仁安／姚本輝；落飛標籤輕微受注（參考點15:55至今+0.75個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "13檔偏外，沙田外檔要蝕位"
        }
       ],
       "summary": "臨場版（資料截至16:23，16:26發出，距開跑484秒（負數即開跑後遲發，見遲發披露））：市場頭5名單同初步版相同（三甲主力5號、3號、1號，冷門備選13號、9號）。初步版至今最大升幅係3號幸運多彩（+4.22個百分點）；參考點（15:55）至今最大郁動係1號八仟好運（+1.41個百分點，標籤輕微受注）。5號牽旺富星獨贏3.3、市場勝率23.6%。獨贏池HK$9,217,637、位置池HK$8,491,866；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項第9場12號121磅（WP頁仍顯示120）。更易事項第9場：12號心中之星將負121磅（26/12 16:18公佈；WP頁16:23負磅欄仍顯示120）；第10場「--」、第11場「--」。無退出、無後備補上、無換騎師（racing.hkjc.com，16:23讀取）。草地A賽道好地。",
       "data_as_of": "2026-12-26T16:23+08:00",
       "issued_at": "2026-12-26T16:26:55+08:00"
      }
     ],
     "race_info": "百合讓賽 1400米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "彪形勇將",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍2號彪形勇將屬名單外（臨場排名第7、基本面參考第3、最終賠率16.0），頭4名：2號彪形勇將（名單外）、5號牽旺富星（三甲主力）、14號準希望（名單外）、10號天風雲（名單外）；名單馬名次：5號第2、3號第9、1號第6、13號第12、9號第8。累計38場：三甲主力命中22場（57.9%，基線60.9%）、3+2覆蓋25場（65.8%，基線78.7%）、冷門備選3、落飛留意0、名單外13。冷門備選入三甲率20/76（26.3%），三甲主力入三甲率58/114（50.9%）。基本面與市場配對log loss差總和+9.4775（38場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.939、原始z=-2.939、修正門檻2.394、修正後p=0.0099，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計10.5勝對預期11.074勝（n=103）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 2號彪形勇將；2: 5號牽旺富星；3: 14號準希望；4: 10號天風雲；5: 7號高度評價；6: 1號八仟好運；7: 11號戀愛狂；8: 9號盈妮威楓；9: 3號幸運多彩；10: 4號開心三寶；11: 12號心中之星；12: 13號久久為軍；13: 6號綫路桂冠；14: 8號馬馳登",
      "note": "冠軍2號彪形勇將（名單外、臨場第7、快照獨贏16、最終16.0，獨贏派166.50）勝出；頭4名依次2號彪形勇將（名單外）、5號牽旺富星（三甲主力）、14號準希望（名單外）、10號天風雲（名單外）。名單馬名次：5號第2、3號第9、1號第6、13號第12、9號第8。臨場版log loss 3.0217、Brier 1.0410；初步版log loss 2.9192（冠軍初步排第6）；基本面參考log loss 2.4424、冠軍排第3。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回17.00；名單互搭無中連贏；位置Q無名單互搭命中（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照16:23至最終賠率）：中落飛以上組別[1, 4, 14]實際0勝對快照預期0.246勝（n=3）；冠軍2號尾段由快照16至最終16.0；最終市場log loss 2.9675 對臨場版 3.0217。",
      "news_note": "無news_adj調整；更易事項第9場12號心中之星負121磅（16:18），無退出/後備/換騎師。16:46初步讀派彩為預計派彩，已棄用，以16:51雙源一致正式派彩為準。",
      "rank_prelim": 6,
      "rank_live": 7,
      "rank_correction": null,
      "rank_market": 7,
      "logloss_live": 3.021748,
      "logloss_correction": null,
      "logloss_market": 3.021748,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 5,
         "horse_name": "牽旺富星",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 17.0
        },
        {
         "horse_no": 3,
         "horse_name": "幸運多彩",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "八仟好運",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 13,
         "horse_name": "久久為軍",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "盈妮威楓",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 17.0,
        "payout_total": 17.0,
        "net": -83.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 10,
     "start_time_hkt": "17:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "重新出發",
         "market_prob": 20.2,
         "market_rank": 1,
         "place_prob": 53.6,
         "fundamental_rank": 1,
         "odds": 4.0,
         "place_odds": 1.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（20.2%，獨贏4.0）；基本面參考排名第1；近1仗0勝、1次入三甲（2）；1檔、負135磅、評分78，梁家俊／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "環保巨星",
         "market_prob": 18.0,
         "market_rank": 2,
         "place_prob": 49.4,
         "fundamental_rank": 2,
         "odds": 4.5,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.0%，獨贏4.5）；基本面參考排名第2；近1仗0勝、1次入三甲（2）；7檔、負124磅、評分67，麥文堅／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 13,
         "horse_name": "輝煌猛將",
         "market_prob": 12.8,
         "market_rank": 3,
         "place_prob": 38.1,
         "fundamental_rank": 12,
         "odds": 6.3,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.8%，獨贏6.3）；基本面參考排名第12；近2仗0勝、0次入三甲（5/7）；2檔、負121磅、評分64，杜苑欣／呂健威",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "開心指數",
         "market_prob": 8.4,
         "market_rank": 4,
         "place_prob": 26.5,
         "fundamental_rank": 3,
         "odds": 9.6,
         "place_odds": 3.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.4%，獨贏9.6）；基本面參考排名第3；近6仗0勝、2次入三甲（6/3/6/9/9/3）；6檔、負129磅、評分72，何澤堯／文家良；爆冷訊號：基本面參考第3高過市場第4；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "火尖槍",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.4,
         "fundamental_rank": 8,
         "odds": 11,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第8；近1仗0勝、0次入三甲（4）；10檔、負130磅、評分73，奧爾民／賀賢；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率23%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$596,983、位置池HK$410,676，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。 並列提示：[(3, 10, 5)] 市場概率並列（同獨贏賠率），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "重新出發",
         "market_prob": 23.2,
         "market_rank": 1,
         "place_prob": 59.3,
         "fundamental_rank": 1,
         "odds": 3.5,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.2%，獨贏3.5）；基本面參考排名第1；近1仗0勝、1次入三甲（2）；1檔、負135磅、評分78，梁家俊／羅富全；落飛標籤無明顯變化（參考點16:35至今+0.47個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "環保巨星",
         "market_prob": 15.6,
         "market_rank": 2,
         "place_prob": 45.0,
         "fundamental_rank": 2,
         "odds": 5.2,
         "place_odds": 2.5,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.6%，獨贏5.2）；基本面參考排名第2；近1仗0勝、1次入三甲（2）；7檔、負124磅、評分67，麥文堅／蔡約翰；落飛標籤退熱（參考點16:35至今-2.97個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 3,
         "horse_no": 13,
         "horse_name": "輝煌猛將",
         "market_prob": 13.7,
         "market_rank": 3,
         "place_prob": 40.8,
         "fundamental_rank": 12,
         "odds": 5.9,
         "place_odds": 2.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.7%，獨贏5.9）；基本面參考排名第12；近2仗0勝、0次入三甲（5/7）；2檔、負121磅、評分64，杜苑欣／呂健威；落飛標籤無明顯變化（參考點16:35至今-1.97個百分點）",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "火尖槍",
         "market_prob": 9.7,
         "market_rank": 4,
         "place_prob": 30.3,
         "fundamental_rank": 8,
         "odds": 8.4,
         "place_odds": 3.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.7%，獨贏8.4）；基本面參考排名第8；近1仗0勝、0次入三甲（4）；10檔、負130磅、評分73，奧爾民／賀賢；落飛標籤中落飛（參考點16:35至今+3.37個百分點）；爆冷訊號：入三甲概率30%唔低；落飛標籤中落飛",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 4,
         "horse_name": "開心指數",
         "market_prob": 9.5,
         "market_rank": 5,
         "place_prob": 30.0,
         "fundamental_rank": 3,
         "odds": 8.5,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.5%，獨贏8.5）；基本面參考排名第3；近6仗0勝、2次入三甲（6/3/6/9/9/3）；6檔、負129磅、評分72，何澤堯／文家良；落飛標籤無明顯變化（參考點16:35至今-0.55個百分點）；爆冷訊號：基本面參考第3高過市場第5；入三甲概率30%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16:58，16:59發出，距開跑618秒（負數即開跑後遲發，見遲發披露））：市場頭5名單同初步版相同（三甲主力1號、5號、13號，冷門備選3號、4號）。初步版至今最大升幅係1號重新出發（+2.96個百分點）；參考點（16:35）至今最大郁動係3號火尖槍（+3.37個百分點，標籤中落飛）。1號重新出發獨贏3.5、市場勝率23.2%。獨贏池HK$9,481,579、位置池HK$9,009,530；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項以今次讀取為準（見下）。更易事項第10場「--」、第11場「--」（racing.hkjc.com，16:58讀取）：無退出、無後備補上、無換騎師、無負磅/配備更改。草地A賽道好地，度地儀2.72、硬度指數9.17（11:30更新）。",
       "data_as_of": "2026-12-26T16:58+08:00",
       "issued_at": "2026-12-26T16:59:41+08:00"
      }
     ],
     "race_info": "蓮花讓賽 1200米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 4,
      "winner_name": "開心指數",
      "winner_group": "longshot2",
      "winner_group_label": "冷門備選",
      "structural": "冠軍4號開心指數屬冷門備選（臨場排名第5、基本面參考第3、最終賠率6.0），頭4名：4號開心指數（冷門備選）、14號客家福星（名單外）、7號睿明途嘉（名單外）、2號遙遙領先（名單外）；名單馬名次：1號第9、5號第11、13號第13、3號第5、4號第1。累計39場：三甲主力命中22場（56.4%，基線60.9%）、3+2覆蓋26場（66.7%，基線78.7%）、冷門備選4、落飛留意0、名單外13。冷門備選入三甲率21/78（26.9%），三甲主力入三甲率58/117（49.6%）。基本面與市場配對log loss差總和+9.2673（39場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.846、原始z=-2.846、修正門檻2.394、修正後p=0.0132，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計11.5勝對預期11.431勝（n=106）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 4號開心指數；2: 14號客家福星；3: 7號睿明途嘉；4: 2號遙遙領先；5: 3號火尖槍；6: 9號精英高球；7: 10號爆冷猴王；8: 8號比特風雲；9: 1號重新出發；10: 6號飛躍英雄；11: 5號環保巨星；12: 12號八威昇騰；13: 13號輝煌猛將；14: 11號青泉寶",
      "note": "冠軍4號開心指數（冷門備選、臨場第5、快照獨贏8.5、最終6.0，獨贏派60.00）勝出；頭4名依次4號開心指數（冷門備選）、14號客家福星（名單外）、7號睿明途嘉（名單外）、2號遙遙領先（名單外）。名單馬名次：1號第9、5號第11、13號第13、3號第5、4號第1。臨場版log loss 2.3495、Brier 0.9366；初步版log loss 2.4741（冠軍初步排第4）；基本面參考log loss 2.1393、冠軍排第3。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回60.00、位置回19.50；名單互搭無中連贏；位置Q無名單互搭命中（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[3, 9]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照16:58至最終賠率）：中落飛以上組別[1, 4, 14]實際1勝對快照預期0.357勝（n=3）；冠軍4號尾段由快照8.5至最終6.0；最終市場log loss 2.0099 對臨場版 2.3495。",
      "news_note": "無news_adj調整；更易事項第10場--（17:24讀，無退出/後備/換騎師/負磅變更）。17:18 racing頁僅預計派彩已棄用，以17:23 bet/17:24 racing雙源一致派彩為準；完整名次/最終賠率17:27 racing localresults專屬連結讀取。",
      "rank_prelim": 4,
      "rank_live": 5,
      "rank_correction": null,
      "rank_market": 5,
      "logloss_live": 2.349519,
      "logloss_correction": null,
      "logloss_market": 2.349519,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "重新出發",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "環保巨星",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 13,
         "horse_name": "輝煌猛將",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "火尖槍",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 4,
         "horse_name": "開心指數",
         "rank": 5,
         "pos": 1,
         "win_div": 60.0,
         "pla_div": 19.5
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 60.0,
        "payout_pla": 19.5,
        "payout_total": 79.5,
        "net": -20.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 11,
     "start_time_hkt": "17:45",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 13,
         "horse_name": "美麗大獎",
         "market_prob": 34.0,
         "market_rank": 1,
         "place_prob": 74.8,
         "fundamental_rank": 1,
         "odds": 2.4,
         "place_odds": 1.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（34.0%，獨贏2.4）；基本面參考排名第1；近4仗1勝、3次入三甲（2/1/2/6）；1檔、負117磅、評分61，艾兆禮／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "星月飛雲",
         "market_prob": 11.7,
         "market_rank": 2,
         "place_prob": 37.4,
         "fundamental_rank": 3,
         "odds": 7.0,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.7%，獨贏7.0）；基本面參考排名第3；近6仗1勝、2次入三甲（2/8/1/8/10/12）；10檔、負130磅、評分74，杜苑欣／韋達",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "競駿皇者",
         "market_prob": 10.9,
         "market_rank": 3,
         "place_prob": 35.3,
         "fundamental_rank": 5,
         "odds": 7.5,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.9%，獨贏7.5）；基本面參考排名第5；近6仗0勝、2次入三甲（3/8/11/4/3/6）；7檔、負123磅、評分67，霍宏聲／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "富國兄弟",
         "market_prob": 6.8,
         "market_rank": 4,
         "place_prob": 23.3,
         "fundamental_rank": 2,
         "odds": 12,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（6.8%，獨贏12）；基本面參考排名第2；近6仗2勝、3次入三甲（12/1/11/3/1/12）；13檔、負130磅、評分74，袁幸堯／葉楚航；爆冷訊號：基本面參考第2高過市場第4；入三甲概率23%",
         "risk": "13檔偏外，沙田外檔要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "天王星",
         "market_prob": 6.8,
         "market_rank": 5,
         "place_prob": 23.3,
         "fundamental_rank": 11,
         "odds": 12,
         "place_odds": 3.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.8%，獨贏12）；基本面參考排名第11；近2仗0勝、0次入三甲（6/4）；11檔、負122磅、評分66，金誠剛／大衛希斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率23%",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$485,708、位置池HK$317,025，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。 並列提示：[(7, 12, 5)] 市場概率並列（同獨贏賠率），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2026-12-26T10:20+08:00",
       "issued_at": "2026-12-26T10:24:11+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 13,
         "horse_name": "美麗大獎",
         "market_prob": 35.5,
         "market_rank": 1,
         "place_prob": 77.2,
         "fundamental_rank": 1,
         "odds": 2.3,
         "place_odds": 1.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（35.5%，獨贏2.3）；基本面參考排名第1；近4仗1勝、3次入三甲（2/1/2/6）；1檔、負117磅、評分61，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點17:10至今+0.37個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "競駿皇者",
         "market_prob": 13.4,
         "market_rank": 2,
         "place_prob": 43.0,
         "fundamental_rank": 5,
         "odds": 6.1,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.4%，獨贏6.1）；基本面參考排名第5；近6仗0勝、2次入三甲（3/8/11/4/3/6）；7檔、負123磅、評分67，霍宏聲／游達榮；落飛標籤無明顯變化（參考點17:10至今-0.79個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "星月飛雲",
         "market_prob": 12.0,
         "market_rank": 3,
         "place_prob": 39.4,
         "fundamental_rank": 3,
         "odds": 6.8,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.0%，獨贏6.8）；基本面參考排名第3；近6仗1勝、2次入三甲（2/8/1/8/10/12）；10檔、負130磅、評分74，杜苑欣／韋達；落飛標籤無明顯變化（參考點17:10至今-0.42個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 12,
         "horse_name": "發發發",
         "market_prob": 8.3,
         "market_rank": 4,
         "place_prob": 28.8,
         "fundamental_rank": 12,
         "odds": 9.8,
         "place_odds": 4.1,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.3%，獨贏9.8）；基本面參考排名第12；近3仗0勝、0次入三甲（4/5/12）；3檔、負118磅、評分62，班德禮／桂福特；落飛標籤中落飛（參考點17:10至今+2.12個百分點）；爆冷訊號：入三甲概率29%唔低；落飛標籤中落飛",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "富國兄弟",
         "market_prob": 6.3,
         "market_rank": 5,
         "place_prob": 22.3,
         "fundamental_rank": 2,
         "odds": 13,
         "place_odds": 3.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.3%，獨贏13）；基本面參考排名第2；近6仗2勝、3次入三甲（12/1/11/3/1/12）；13檔、負130磅、評分74，袁幸堯／葉楚航；落飛標籤無明顯變化（參考點17:10至今+0.07個百分點）；爆冷訊號：基本面參考第2高過市場第5",
         "risk": "13檔偏外，沙田外檔要蝕位"
        }
       ],
       "summary": "臨場版（資料截至17:37，17:38發出，距開跑372秒（負數即開跑後遲發，見遲發披露））：市場頭5同初步版有變（初步版[2, 5, 6, 7, 13]→臨場[2, 5, 6, 12, 13]）（三甲主力13號、6號、2號，冷門備選12號、5號）。初步版至今最大升幅係6號競駿皇者（+2.52個百分點）；參考點（17:10）至今最大郁動係12號發發發（+2.12個百分點，標籤中落飛）。13號美麗大獎獨贏2.3、市場勝率35.5%。獨贏池HK$11,879,421、位置池HK$10,357,265；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致；更易事項以今次讀取為準（見下）。更易事項第11場「--」（racing.hkjc.com，17:38讀取）：無退出、無後備補上、無換騎師、無負磅/配備更改。草地A賽道好地，度地儀2.72、硬度指數9.17（11:30更新）。賠率並列：47.0倍1號、9號（排名10/11）。",
       "data_as_of": "2026-12-26T17:37+08:00",
       "issued_at": "2026-12-26T17:38:47+08:00"
      }
     ],
     "race_info": "金盞花讓賽 1400米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "星月飛雲",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍2號星月飛雲屬三甲主力（臨場排名第3、基本面參考第3、最終賠率9.3），頭4名：2號星月飛雲（三甲主力）、9號開心鑽寶（名單外）、5號富國兄弟（冷門備選）、6號競駿皇者（三甲主力）；名單馬名次：13號第5、6號第4、2號第1、12號第7、5號第3。累計40場：三甲主力命中23場（57.5%，基線60.9%）、3+2覆蓋27場（67.5%，基線78.7%）、冷門備選4、落飛留意0、名單外13。冷門備選入三甲率22/80（27.5%），三甲主力入三甲率59/120（49.2%）。基本面與市場配對log loss差總和+9.4339（40場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.897、原始z=-2.897、修正門檻2.394、修正後p=0.0113，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計11.5勝對預期11.918勝（n=110）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 2號星月飛雲；2: 9號開心鑽寶；3: 5號富國兄弟；4: 6號競駿皇者；5: 13號美麗大獎；6: 14號國千金；7: 12號發發發；8: 3號偵探之神；9: 7號天王星；10: 4號星運少爵；11: 8號獅子精神；12: 10號萬事順；13: 1號會當凌；14: 11號寰宇神采",
      "note": "冠軍2號星月飛雲（三甲主力、臨場第3、快照獨贏6.8、最終9.3，獨贏派93.00）勝出；頭4名依次2號星月飛雲（三甲主力）、9號開心鑽寶（名單外）、5號富國兄弟（冷門備選）、6號競駿皇者（三甲主力）。名單馬名次：13號第5、6號第4、2號第1、12號第7、5號第3。臨場版log loss 2.1185、Brier 0.9379；初步版log loss 2.1492（冠軍初步排第2）；基本面參考log loss 2.2851、冠軍排第3。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回93.00、位置回50.50；名單互搭無中連贏；位置Q 2,5派117.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[12]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照17:37至最終賠率）：中落飛以上組別[5, 9, 13, 14]實際0勝對快照預期0.487勝（n=4）；冠軍2號尾段由快照6.8至最終9.3；最終市場log loss 2.4276 對臨場版 2.1185。",
      "news_note": "無news_adj調整；更易事項第11場--（17:47及18:00讀，無退出/後備/換騎師）。bet頁17:47-17:58顯示稍後公佈、racing頁17:47-17:51僅預計派彩，均已棄用；17:59 bet/racing雙源一致派彩（無臨時標記），18:03 racing完整名次/最終賠率。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.118482,
      "logloss_correction": null,
      "logloss_market": 2.118482,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 13,
         "horse_name": "美麗大獎",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "競駿皇者",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "星月飛雲",
         "rank": 3,
         "pos": 1,
         "win_div": 93.0,
         "pla_div": 21.0
        },
        {
         "horse_no": 12,
         "horse_name": "發發發",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "富國兄弟",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 29.5
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          2,
          5
         ],
         "names": [
          "星月飛雲",
          "富國兄弟"
         ],
         "div": 117.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 93.0,
        "payout_pla": 50.5,
        "payout_total": 143.5,
        "net": 43.5
       },
       "combo_data_missing": false
      }
     }
    }
   ],
   "summary": "2026-12-26（星期六）沙田日賽全日總結（框架 v1.2 市場主導 3+2，紙上分析，11場全覆盤，賽果逐場雙源核實門檻通過，派彩齊 WIN/PLA/QIN/QPL；數字全部由 ledger 程式重算）：今日冠軍組別——三甲主力4場（R1 9號牛精豪情（臨場第3）、R3 3號勇謀神駒（臨場第2）、R6 1號八玲瓏（臨場第1）、R11 2號星月飛雲（臨場第3））、冷門備選3場（R2 3號我最好（臨場第4）、R5 14號神箭（臨場第4）、R10 4號開心指數（臨場第5））、落飛留意0場、名單外4場（R4 7號喜駿昇星（臨場第7）、R7 9號榮利雙收（臨場第11）、R8 3號領創優勢（臨場第7）、R9 2號彪形勇將（臨場第7））；首選（市場頭名）1/11命中。今日三甲主力覆蓋4/11（36.4%，回測基線60.9%），3+2覆蓋7/11（63.6%，基線78.7%）；名單馬入頭3名共20匹次、入頭4名共25匹次。冷門備選入三甲率：今日6/22（27.3%），累計22/80（27.5%），入頭四累計30/80、贏5匹；三甲主力入三甲率今日14/33（42.4%），累計59/120（49.2%）（用戶2026-12-24批准加入，只加量度唔改3+2定義）。累計40場：三甲主力23場（57.5%對基線60.9%）、冷門備選4、落飛留意0、名單外13；3+2覆蓋27/40（67.5%對基線78.7%，細樣本照實披露）；首選累計5/40。準確度：今日臨場版log loss總和26.7565（平均2.4324），最終市場26.0492（平均2.3681）；初步版27.2791；基本面參考27.8091。累計40場臨場版總和90.6783（平均2.2670）、最終市場87.9585、基本面100.1122。方向評估（已計多重測試修正）：N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕）；基本面與市場配對log loss差總和+9.4339（40場，基本面較差為正），基本面改善原始z=-2.897、修正門檻2.394、修正後p=0.0113，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」，支持維持市場主導，唔加權、唔改方向/3+2定義/決策點（改方向要達門檻加用戶批准）。落飛組別：強落飛全日0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，累計0勝對預期0.000勝）；尾段中落飛以上組別累計11.5勝對T-3預期11.918勝（n=110），只記錄，唔構成改決策點證據。news_adj全日0次。紙上ROI（每注$10、官方派彩）：累計40場首選獨贏-63.1%、三甲主力獨贏13.5%、3+2名單獨贏-8.3%、三甲主力位置-5.5%、3+2名單位置-11.1%；紙上量度，樣本遠未到200場深檢視門檻，唔作優勢聲稱。時間預算披露：11場臨場版margin（發出至開跑）——R1 384秒、R2 437秒、R3 315秒、R4 236秒、R5 -363秒、R6 -102秒、R7 470秒、R8 239秒、R9 484秒、R10 618秒、R11 372秒。R5（-363秒，14:36發出、已開跑後補發）同R6（-102秒，15:01發出）遲過開跑、唔達至少2分鐘margin目標，如實披露；下一賽日要提早抓取/發出預算，避免再遲。其餘9場236–618秒達標。臨場更正：R1有1次live_correction（累計更正1次），原版保留、覆盤分開量度。工具寫入身份：全日同步經現有owner路徑，無被拒/延遲報告。結構檢視結論：今日3+2覆蓋7/11低過基線，屬細樣本波動，未達改方向證據門檻；唔改（證據支持現行市場主導）。深檢視喺200場或20個賽日先做。下一賽日2026-12-29跑馬地夜賽，賽前準備照常核實。",
   "structural_conclusion": "結構檢視（2026-12-26 沙田11場，累計40場）：今日三甲主力4/11、3+2 7/11（基線60.9%/78.7%），累計三甲主力23/40、3+2 27/40；冷門備選入三甲率累計22/80（27.5%），三甲主力59/120（49.2%）；基本面改善z=-2.897（N=3、修正門檻2.394、修正後p=0.0113），係支持現行市場主導方法嘅證據，唔加權、唔改3+2定義；強落飛0匹未可測，尾段落飛11.5勝對預期11.918勝（n=110）只記錄。R5/R6臨場版遲過開跑（margin -363/-102秒）已披露，下一賽日提早預算。深檢視喺200場或20個賽日先做；改方向要達門檻加用戶批准。"
  },
  {
   "date": "2026-12-29",
   "venue": "HV",
   "venue_zh": "跑馬地",
   "races": [
    {
     "race_no": 1,
     "start_time_hkt": "18:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 8,
         "horse_name": "銳一",
         "market_prob": 24.6,
         "market_rank": 1,
         "place_prob": 61.7,
         "fundamental_rank": 1,
         "odds": 3.3,
         "place_odds": 1.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.6%，獨贏3.3）；基本面參考排名第1；近5仗0勝、3次入三甲（8/3/2/2/5）；9檔、負126磅、評分29，杜苑欣／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "開心五月",
         "market_prob": 15.0,
         "market_rank": 2,
         "place_prob": 44.0,
         "fundamental_rank": 6,
         "odds": 5.4,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.0%，獨贏5.4）；基本面參考排名第6；近5仗0勝、0次入三甲（4/8/9/7/11）；8檔、負135磅、評分38，袁幸堯／告東尼",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "無極勇將",
         "market_prob": 10.8,
         "market_rank": 3,
         "place_prob": 33.6,
         "fundamental_rank": 7,
         "odds": 7.5,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.8%，獨贏7.5）；基本面參考排名第7；近5仗0勝、0次入三甲（7/8/13/8/8）；4檔、負133磅、評分36，麥文堅／游達榮",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "星光快驅",
         "market_prob": 10.7,
         "market_rank": 4,
         "place_prob": 33.2,
         "fundamental_rank": 3,
         "odds": 7.6,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.7%，獨贏7.6）；基本面參考排名第3；近4仗0勝、1次入三甲（3/W(v)/6/9/9）；3檔、負133磅、評分36，奧爾民／黎昭昇；爆冷訊號：基本面參考第3高過市場第4；入三甲概率33%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "獎星",
         "market_prob": 9.9,
         "market_rank": 5,
         "place_prob": 31.1,
         "fundamental_rank": 2,
         "odds": 8.2,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.9%，獨贏8.2）；基本面參考排名第2；近5仗0勝、1次入三甲（8/8/5/3/6）；2檔、負128磅、評分31，潘明輝／羅富全；爆冷訊號：基本面參考第2高過市場第5；入三甲概率31%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,316,863、位置池HK$1,007,744，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 8,
         "horse_name": "銳一",
         "market_prob": 24.0,
         "market_rank": 1,
         "place_prob": 60.8,
         "fundamental_rank": 1,
         "odds": 3.4,
         "place_odds": 1.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.0%，獨贏3.4）；基本面參考排名第1；近5仗0勝、3次入三甲（8/3/2/2/5）；9檔、負126磅、評分29，杜苑欣／甘敏斯；落飛標籤無明顯變化（參考點17:52至今-0.62個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "開心五月",
         "market_prob": 16.0,
         "market_rank": 2,
         "place_prob": 46.1,
         "fundamental_rank": 6,
         "odds": 5.1,
         "place_odds": 2.2,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.0%，獨贏5.1）；基本面參考排名第6；近5仗0勝、0次入三甲（4/8/9/7/11）；8檔、負135磅、評分38，袁幸堯／告東尼；落飛標籤輕微受注（參考點17:52至今+0.95個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "獎星",
         "market_prob": 12.2,
         "market_rank": 3,
         "place_prob": 37.1,
         "fundamental_rank": 2,
         "odds": 6.7,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.2%，獨贏6.7）；基本面參考排名第2；近5仗0勝、1次入三甲（8/8/5/3/6）；2檔、負128磅、評分31，潘明輝／羅富全；落飛標籤中落飛（參考點17:52至今+2.27個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "無極勇將",
         "market_prob": 10.3,
         "market_rank": 4,
         "place_prob": 32.3,
         "fundamental_rank": 7,
         "odds": 7.9,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.3%，獨贏7.9）；基本面參考排名第7；近5仗0勝、0次入三甲（7/8/13/8/8）；4檔、負133磅、評分36，麥文堅／游達榮；落飛標籤無明顯變化（參考點17:52至今-0.50個百分點）；爆冷訊號：入三甲概率32%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "星光快驅",
         "market_prob": 9.5,
         "market_rank": 5,
         "place_prob": 30.0,
         "fundamental_rank": 3,
         "odds": 8.6,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.5%，獨贏8.6）；基本面參考排名第3；近5仗0勝、1次入三甲（3/W(v)/6/9/9）；3檔、負133磅、評分36，奧爾民／黎昭昇；落飛標籤無明顯變化（參考點17:52至今-1.20個百分點）；爆冷訊號：基本面參考第3高過市場第5；入三甲概率30%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至18:33，18:34發出，距開跑5分39秒）：市場頭5名單同初步版相同（三甲主力8號、1號、7號，冷門備選2號、5號）。初步版至今最大升幅係7號獎星（+2.27個百分點）。8號銳一獨贏3.4、市場勝率24.0%。獨贏池HK$8,601,021、位置池HK$7,944,575；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致（基線值，更易事項無變動）。更易事項第1場顯示「--」，無退出、無後備補上、無換騎師（racing.hkjc.com，18:33讀取）。",
       "data_as_of": "2026-12-29T18:33+08:00",
       "issued_at": "2026-12-29T18:34:20+08:00"
      }
     ],
     "race_info": "調景嶺讓賽 1650米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 8,
      "winner_name": "銳一",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍8號銳一屬三甲主力（臨場排名第1、基本面參考第1、最終賠率2.7），頭4名：8號銳一（三甲主力）、6號安定神駒（名單外）、2號無極勇將（冷門備選）、1號開心五月（三甲主力）；名單馬名次：8號第1、1號第4、7號第5、2號第3、5號第10。累計41場：三甲主力命中24場（58.5%，基線60.9%）、3+2覆蓋28場（68.3%，基線78.7%）、冷門備選4、落飛留意0、名單外13。冷門備選入三甲率23/82（28.0%），三甲主力入三甲率60/123（48.8%）。基本面與市場配對log loss差總和+9.5732（41場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-2.940、原始z=-2.940、修正門檻2.394、修正後p=0.0098，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計12.5勝對預期12.158勝（n=111）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 8號銳一；2: 6號安定神駒；3: 2號無極勇將；4: 1號開心五月；5: 7號獎星；6: 9號幸運福星；7: 3號健康小馬；8: 10號駟跑得；9: 4號勝利君子；10: 5號星光快驅；11: 12號至高心得；12: 11號揚威四海",
      "note": "冠軍8號銳一（三甲主力、臨場第1、快照獨贏3.4、最終2.7，獨贏派27.00）勝出；頭4名依次8號銳一（三甲主力）、6號安定神駒（名單外）、2號無極勇將（冷門備選）、1號開心五月（三甲主力）。名單馬名次：8號第1、1號第4、7號第5、2號第3、5號第10。臨場版log loss 1.4275、Brier 0.6514；初步版log loss 1.4020（冠軍初步排第1）；基本面參考log loss 1.5669、冠軍排第1。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回27.00、位置回45.50；名單互搭無中連贏；位置Q 2,8派57.50（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[7]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照18:33至最終賠率）：中落飛以上組別[8]實際1勝對快照預期0.240勝（n=1）；冠軍8號尾段由快照3.4至最終2.7；最終市場log loss 1.1913 對臨場版 1.4275。",
      "news_note": "無news_adj調整；更易事項第1場--（18:33及18:38讀，無退出/後備/換騎師）。bet賽果頁18:49、racing賽果頁18:49雙源一致（racing初讀派彩欄標預計派彩、18:51補讀已改標派彩，數字不變），18:51完整名次/最終賠率。",
      "rank_prelim": 1,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.427529,
      "logloss_correction": null,
      "logloss_market": 1.427529,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 8,
         "horse_name": "銳一",
         "rank": 1,
         "pos": 1,
         "win_div": 27.0,
         "pla_div": 14.0
        },
        {
         "horse_no": 1,
         "horse_name": "開心五月",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 7,
         "horse_name": "獎星",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "無極勇將",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 31.5
        },
        {
         "horse_no": 5,
         "horse_name": "星光快驅",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          2,
          8
         ],
         "names": [
          "無極勇將",
          "銳一"
         ],
         "div": 57.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 27.0,
        "payout_pla": 45.5,
        "payout_total": 72.5,
        "net": -27.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 2,
     "start_time_hkt": "19:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "焦點",
         "market_prob": 28.9,
         "market_rank": 1,
         "place_prob": 67.8,
         "fundamental_rank": 2,
         "odds": 2.8,
         "place_odds": 1.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（28.9%，獨贏2.8）；基本面參考排名第2；近5仗0勝、1次入三甲（9/7/4/3/4）；6檔、負135磅、評分40，潘頓／游達榮",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "銳高",
         "market_prob": 12.8,
         "market_rank": 2,
         "place_prob": 39.1,
         "fundamental_rank": 3,
         "odds": 6.3,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.8%，獨贏6.3）；基本面參考排名第3；近5仗1勝、1次入三甲（5/6/1/10/11）；1檔、負134磅、評分39，杜苑欣／文家良",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "有盈勇士",
         "market_prob": 8.9,
         "market_rank": 3,
         "place_prob": 28.6,
         "fundamental_rank": 5,
         "odds": 9.1,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（8.9%，獨贏9.1）；基本面參考排名第5；近5仗0勝、2次入三甲（9/2/3/8/11）；2檔、負133磅、評分38，麥文堅／沈集成",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "果然僥倖",
         "market_prob": 8.4,
         "market_rank": 4,
         "place_prob": 27.3,
         "fundamental_rank": 4,
         "odds": 9.6,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.4%，獨贏9.6）；基本面參考排名第4；近5仗0勝、3次入三甲（12/3/3/7/2）；9檔、負123磅、評分28，紀仁安／蘇偉賢；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "雙子美麗",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 26.3,
         "fundamental_rank": 6,
         "odds": 10,
         "place_odds": 3.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第6；近5仗0勝、0次入三甲（4/7/4/12/4）；8檔、負124磅、評分29，艾兆禮／告東尼；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,007,543、位置池HK$690,790，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "焦點",
         "market_prob": 31.3,
         "market_rank": 1,
         "place_prob": 71.7,
         "fundamental_rank": 2,
         "odds": 2.6,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（31.3%，獨贏2.6）；基本面參考排名第2；近5仗0勝、1次入三甲（9/7/4/3/4）；6檔、負135磅、評分40，潘頓／游達榮；落飛標籤無明顯變化（參考點18:57至今-0.00個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "銳高",
         "market_prob": 14.5,
         "market_rank": 2,
         "place_prob": 44.2,
         "fundamental_rank": 3,
         "odds": 5.6,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.5%，獨贏5.6）；基本面參考排名第3；近5仗1勝、1次入三甲（5/6/1/10/11）；1檔、負134磅、評分39，杜苑欣／文家良；落飛標籤無明顯變化（參考點18:57至今-0.00個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 9,
         "horse_name": "果然僥倖",
         "market_prob": 9.7,
         "market_rank": 3,
         "place_prob": 31.6,
         "fundamental_rank": 4,
         "odds": 8.4,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.7%，獨贏8.4）；基本面參考排名第4；近5仗0勝、3次入三甲（12/3/3/7/2）；9檔、負123磅、評分28，紀仁安／蘇偉賢；落飛標籤無明顯變化（參考點18:57至今-0.00個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "有盈勇士",
         "market_prob": 8.4,
         "market_rank": 4,
         "place_prob": 27.9,
         "fundamental_rank": 5,
         "odds": 9.7,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.4%，獨贏9.7）；基本面參考排名第5；近5仗0勝、2次入三甲（9/2/3/8/11）；2檔、負133磅、評分38，麥文堅／沈集成；落飛標籤無明顯變化（參考點18:57至今-0.00個百分點）；爆冷訊號：入三甲概率28%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "雙子美麗",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 27.1,
         "fundamental_rank": 6,
         "odds": 10,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第6；近5仗0勝、0次入三甲（4/7/4/12/4）；8檔、負124磅、評分29，艾兆禮／告東尼；落飛標籤無明顯變化（參考點18:57至今-0.08個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至19:02，19:03發出，距開跑6分36秒）：市場頭5名單同初步版相同（三甲主力1號、2號、9號，冷門備選3號、8號）。初步版至今最大升幅係1號焦點（+2.42個百分點）。1號焦點獨贏2.6、市場勝率31.3%。獨贏池HK$8,183,528、位置池HK$7,372,447；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/負磅/評分/騎師/練馬師/配備基線同初步版逐欄一致（基線值，更易事項無變動）。更易事項第2場顯示「--」，無退出、無後備補上、無換騎師、無配備更改（racing.hkjc.com，19:02讀取）。賠率並列：30.0倍4號、12號（排名11/12）；16.0倍6號、7號（排名6/7）。",
       "data_as_of": "2026-12-29T19:02:00+08:00",
       "issued_at": "2026-12-29T19:03:23+08:00"
      }
     ],
     "race_info": "上環讓賽 1200米 第五班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 8,
      "winner_name": "雙子美麗",
      "winner_group": "longshot2",
      "winner_group_label": "冷門備選",
      "structural": "冠軍8號雙子美麗屬冷門備選（臨場排名第5、基本面參考第6、最終賠率5.0），頭4名：8號雙子美麗（冷門備選）、2號銳高（三甲主力）、12號怡昌奇兵（名單外）、1號焦點（三甲主力）；名單馬名次：1號第4、2號第2、9號第10、3號第6、8號第1。累計42場：三甲主力命中24場（57.1%，基線60.9%）、3+2覆蓋29場（69.0%，基線78.7%）、冷門備選5、落飛留意0、名單外13。冷門備選入三甲率24/84（28.6%），三甲主力入三甲率61/126（48.4%）。基本面與市場配對log loss差總和+9.9499（42場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.053、原始z=-3.053、修正門檻2.394、修正後p=0.0068，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計13.5勝對預期12.513勝（n=116）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 8號雙子美麗；2: 2號銳高；3: 12號怡昌奇兵；4: 1號焦點；5: 7號旭能精英；6: 3號有盈勇士；7: 11號迅意；8: 6號順成之星；9: 4號豪邁先登；10: 9號果然僥倖；11: 10號歷險大將；12: 5號添喜運",
      "note": "冠軍8號雙子美麗（冷門備選、臨場第5、快照獨贏10、最終5.0，獨贏派50.00）勝出；頭4名依次8號雙子美麗（冷門備選）、2號銳高（三甲主力）、12號怡昌奇兵（名單外）、1號焦點（三甲主力）。名單馬名次：1號第4、2號第2、9號第10、3號第6、8號第1。臨場版log loss 2.5080、Brier 0.9912；初步版log loss 2.5143（冠軍初步排第5）；基本面參考log loss 2.8847、冠軍排第6。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回50.00、位置回44.00；名單互搭中連贏2,8派143.50；位置Q 2,8派63.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照19:02至最終賠率）：中落飛以上組別[2, 5, 7, 8, 11]實際1勝對快照預期0.355勝（n=5）；冠軍8號尾段由快照10至最終5.0；最終市場log loss 1.8243 對臨場版 2.5080。",
      "news_note": "無news_adj調整；更易事項第2場--（19:02讀，無退出/後備/換騎師）。bet賽果頁19:22-19:24、racing賽果頁19:28-19:30雙源一致（racing初讀標預計派彩、補讀已除標，派彩數字不變，完整名次/最終賠率齊）。",
      "rank_prelim": 5,
      "rank_live": 5,
      "rank_correction": null,
      "rank_market": 5,
      "logloss_live": 2.507975,
      "logloss_correction": null,
      "logloss_market": 2.507975,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "焦點",
         "rank": 1,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "銳高",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 22.5
        },
        {
         "horse_no": 9,
         "horse_name": "果然僥倖",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "有盈勇士",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "雙子美麗",
         "rank": 5,
         "pos": 1,
         "win_div": 50.0,
         "pla_div": 21.5
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          2,
          8
         ],
         "names": [
          "銳高",
          "雙子美麗"
         ],
         "div": 143.5
        },
        {
         "type": "QPL",
         "horses": [
          2,
          8
         ],
         "names": [
          "銳高",
          "雙子美麗"
         ],
         "div": 63.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 50.0,
        "payout_pla": 44.0,
        "payout_total": 94.0,
        "net": -6.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 3,
     "start_time_hkt": "19:45",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "沙井之友",
         "market_prob": 18.1,
         "market_rank": 1,
         "place_prob": 49.7,
         "fundamental_rank": 4,
         "odds": 4.5,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.1%，獨贏4.5）；基本面參考排名第4；近5仗0勝、2次入三甲（10/3/3/8/7）；7檔、負129磅、評分54，麥文堅／巫偉傑",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 9,
         "horse_name": "昇龍戰駒",
         "market_prob": 16.3,
         "market_rank": 2,
         "place_prob": 46.0,
         "fundamental_rank": 8,
         "odds": 5.0,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.3%，獨贏5.0）；基本面參考排名第8；近5仗0勝、1次入三甲（12/14/10/10/2）；2檔、負121磅、評分46，何澤堯／伍鵬志",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "團結戰靈",
         "market_prob": 15.4,
         "market_rank": 3,
         "place_prob": 44.0,
         "fundamental_rank": 11,
         "odds": 5.3,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.4%，獨贏5.3）；基本面參考排名第11；近5仗0勝、1次入三甲（9/9/7/3/4）；5檔、負116磅、評分41，田泰安／桂福特",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "領航多福",
         "market_prob": 11.5,
         "market_rank": 4,
         "place_prob": 34.7,
         "fundamental_rank": 6,
         "odds": 7.1,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.5%，獨贏7.1）；基本面參考排名第6；近5仗1勝、3次入三甲（8/10/3/2/1）；11檔、負121磅、評分46，艾道拿／鄭俊偉；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率35%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "極速鵰神",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.6,
         "fundamental_rank": 7,
         "odds": 11,
         "place_odds": 3.2,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第7；近績欄空白（初出/未有往績顯示），基本面資料較少；1檔、負127磅、評分52，金誠剛／甘敏斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率24%",
         "risk": "往績資料少，信心受限"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$749,712、位置池HK$483,387，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。 並列提示：[(5, 7, 5)] 市場概率並列（同獨贏賠率），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "沙井之友",
         "market_prob": 18.1,
         "market_rank": 1,
         "place_prob": 49.9,
         "fundamental_rank": 4,
         "odds": 4.5,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.1%，獨贏4.5）；基本面參考排名第4；近5仗0勝、2次入三甲（10/3/3/8/7）；7檔、負129磅、評分54，麥文堅／巫偉傑；落飛標籤無明顯變化（參考點19:32至今-0.40個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 9,
         "horse_name": "昇龍戰駒",
         "market_prob": 16.3,
         "market_rank": 2,
         "place_prob": 46.2,
         "fundamental_rank": 8,
         "odds": 5.0,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.3%，獨贏5.0）；基本面參考排名第8；近5仗0勝、1次入三甲（12/14/10/10/2）；2檔、負121磅、評分46，何澤堯／伍鵬志；落飛標籤無明顯變化（參考點19:32至今-0.32個百分點）",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "團結戰靈",
         "market_prob": 15.7,
         "market_rank": 3,
         "place_prob": 44.8,
         "fundamental_rank": 11,
         "odds": 5.2,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.7%，獨贏5.2）；基本面參考排名第11；近5仗0勝、1次入三甲（9/9/7/3/4）；5檔、負116磅、評分41，田泰安／桂福特；落飛標籤無明顯變化（參考點19:32至今+0.01個百分點）",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "領航多福",
         "market_prob": 13.3,
         "market_rank": 4,
         "place_prob": 39.5,
         "fundamental_rank": 6,
         "odds": 6.1,
         "place_odds": 1.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（13.3%，獨贏6.1）；基本面參考排名第6；近5仗1勝、3次入三甲（8/10/3/2/1）；11檔、負122磅、評分46，艾道拿／鄭俊偉；落飛標籤無明顯變化（參考點19:32至今-0.21個百分點）；爆冷訊號：入三甲概率40%唔低",
         "risk": "11檔偏外，跑馬地外檔要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 7,
         "horse_name": "老鼠斑",
         "market_prob": 8.7,
         "market_rank": 5,
         "place_prob": 27.3,
         "fundamental_rank": 3,
         "odds": 9.4,
         "place_odds": 3.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.7%，獨贏9.4）；基本面參考排名第3；近5仗1勝、1次入三甲（6/6/12/8/1）；9檔、負125磅、評分50，黃智弘／沈集成；落飛標籤無明顯變化（參考點19:32至今-0.09個百分點）；爆冷訊號：基本面參考第3高過市場第5；入三甲概率27%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至19:37，19:38發出，距開跑6分24秒）：市場頭5同初步版有變（初步版[3, 5, 8, 9, 12]→臨場[3, 7, 8, 9, 12]）（三甲主力3號、9號、12號，冷門備選8號、7號）。初步版至今最大升幅係8號領航多福（+1.85個百分點）。3號沙井之友獨贏4.5、市場勝率18.1%。獨贏池HK$7,497,332、位置池HK$7,622,024；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：8號122磅，其餘基線值。更易事項第3場：8號領航多福將負122磅（29/12 19:23；WP頁仍顯示121磅，臨場版以122磅為準）。無退出、無後備補上、無換騎師（racing.hkjc.com，19:37-19:38讀取）。",
       "data_as_of": "2026-12-29T19:37:00+08:00",
       "issued_at": "2026-12-29T19:38:35+08:00"
      }
     ],
     "race_info": "寶琳讓賽（第二組） 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 3,
      "winner_name": "沙井之友",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍3號沙井之友屬三甲主力（臨場排名第1、基本面參考第4、最終賠率8.0），頭4名：3號沙井之友（三甲主力）、7號老鼠斑（冷門備選）、9號昇龍戰駒（三甲主力）、8號領航多福（冷門備選）；名單馬名次：3號第1、9號第3、12號第5、8號第4、7號第2。累計43場：三甲主力命中25場（58.1%，基線60.9%）、3+2覆蓋30場（69.8%，基線78.7%）、冷門備選5、落飛留意0、名單外13。冷門備選入三甲率25/86（29.1%），三甲主力入三甲率63/129（48.8%）。基本面與市場配對log loss差總和+10.4588（43場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.199、原始z=-3.199、修正門檻2.394、修正後p=0.0041，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計13.5勝對預期12.796勝（n=119）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 3號沙井之友；2: 7號老鼠斑；3: 9號昇龍戰駒；4: 8號領航多福；5: 12號團結戰靈；6: 11號棉棉日上；7: 4號埗埼豐；8: 6號比特星；9: 10號永福；10: 1號騰龍四海；11: 5號極速鵰神；12: 2號通情達理",
      "note": "冠軍3號沙井之友（三甲主力、臨場第1、快照獨贏4.5、最終8.0，獨贏派80.50）勝出；頭4名依次3號沙井之友（三甲主力）、7號老鼠斑（冷門備選）、9號昇龍戰駒（三甲主力）、8號領航多福（冷門備選）。名單馬名次：3號第1、9號第3、12號第5、8號第4、7號第2。臨場版log loss 1.7095、Brier 0.7609；初步版log loss 1.7068（冠軍初步排第1）；基本面參考log loss 2.2183、冠軍排第4。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回80.50、位置回68.00；名單互搭中連贏3,7派241.00；位置Q 3,7派75.00、3,9派91.50、7,9派77.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照19:37至最終賠率）：中落飛以上組別[5, 7, 8]實際0勝對快照預期0.283勝（n=3）；冠軍3號尾段由快照4.5至最終8.0；最終市場log loss 2.2838 對臨場版 1.7095。",
      "news_note": "無news_adj調整；更易事項第3場8號領航多福負122磅（19:23公佈，臨場版已用122），無退出/後備/換騎師。bet賽果頁同racing賽果頁19:59-20:00雙源一致、無臨時標記（首讀幻影錯頁已棄用，補讀頁首確認29/12/2026跑馬地、馬名同基線吻合）。",
      "rank_prelim": 1,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.709485,
      "logloss_correction": null,
      "logloss_market": 1.709485,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 3,
         "horse_name": "沙井之友",
         "rank": 1,
         "pos": 1,
         "win_div": 80.5,
         "pla_div": 25.5
        },
        {
         "horse_no": 9,
         "horse_name": "昇龍戰駒",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 23.5
        },
        {
         "horse_no": 12,
         "horse_name": "團結戰靈",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "領航多福",
         "rank": 4,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 7,
         "horse_name": "老鼠斑",
         "rank": 5,
         "pos": 2,
         "win_div": null,
         "pla_div": 19.0
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          3,
          7
         ],
         "names": [
          "沙井之友",
          "老鼠斑"
         ],
         "div": 241.0
        },
        {
         "type": "QPL",
         "horses": [
          3,
          7
         ],
         "names": [
          "沙井之友",
          "老鼠斑"
         ],
         "div": 75.0
        },
        {
         "type": "QPL",
         "horses": [
          3,
          9
         ],
         "names": [
          "沙井之友",
          "昇龍戰駒"
         ],
         "div": 91.5
        },
        {
         "type": "QPL",
         "horses": [
          7,
          9
         ],
         "names": [
          "老鼠斑",
          "昇龍戰駒"
         ],
         "div": 77.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 80.5,
        "payout_pla": 68.0,
        "payout_total": 148.5,
        "net": 48.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 4,
     "start_time_hkt": "20:15",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "知道穩勝",
         "market_prob": 19.0,
         "market_rank": 1,
         "place_prob": 51.6,
         "fundamental_rank": 1,
         "odds": 4.3,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.0%，獨贏4.3）；基本面參考排名第1；近5仗0勝、1次入三甲（8/8/3/6/11）；3檔、負133磅、評分58，潘頓／沈集成",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 4,
         "horse_name": "勤德天下",
         "market_prob": 15.4,
         "market_rank": 2,
         "place_prob": 44.2,
         "fundamental_rank": 2,
         "odds": 5.3,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.4%，獨贏5.3）；基本面參考排名第2；近5仗1勝、4次入三甲（3/2/6/2/1）；12檔、負132磅、評分57，麥文堅／鄭俊偉",
         "risk": "12檔偏外，跑馬地要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "金駒永騰",
         "market_prob": 15.2,
         "market_rank": 3,
         "place_prob": 43.6,
         "fundamental_rank": 4,
         "odds": 5.4,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.2%，獨贏5.4）；基本面參考排名第4；近5仗0勝、3次入三甲（4/2/2/2/4）；7檔、負126磅、評分51，巴度／伍鵬志",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "有財有勢",
         "market_prob": 10.9,
         "market_rank": 4,
         "place_prob": 33.3,
         "fundamental_rank": 8,
         "odds": 7.5,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.9%，獨贏7.5）；基本面參考排名第8；近5仗0勝、0次入三甲（10/6/10/5/8）；5檔、負133磅、評分58，黎應揚／蔡約翰；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率33%",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "同心",
         "market_prob": 10.9,
         "market_rank": 5,
         "place_prob": 33.3,
         "fundamental_rank": 5,
         "odds": 7.5,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.9%，獨贏7.5）；基本面參考排名第5；近5仗1勝、3次入三甲（6/2/2/6/1）；6檔、負125磅、評分50，何澤堯／呂健威；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率33%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,830,648、位置池HK$1,213,643，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 6,
         "horse_name": "知道穩勝",
         "market_prob": 20.9,
         "market_rank": 1,
         "place_prob": 56.0,
         "fundamental_rank": 1,
         "odds": 3.9,
         "place_odds": 1.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（20.9%，獨贏3.9）；基本面參考排名第1；近5仗0勝、1次入三甲（8/8/3/6/11）；3檔、負133磅、評分58，潘頓／沈集成；落飛標籤無明顯變化（參考點20:02至今+0.45個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 4,
         "horse_name": "勤德天下",
         "market_prob": 18.1,
         "market_rank": 2,
         "place_prob": 50.8,
         "fundamental_rank": 2,
         "odds": 4.5,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（18.1%，獨贏4.5）；基本面參考排名第2；近5仗1勝、4次入三甲（3/2/6/2/1）；12檔、負132磅、評分57，麥文堅／鄭俊偉；落飛標籤無明顯變化（參考點20:02至今-0.91個百分點）",
         "risk": "12檔偏外，跑馬地外檔要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "金駒永騰",
         "market_prob": 15.4,
         "market_rank": 3,
         "place_prob": 45.0,
         "fundamental_rank": 4,
         "odds": 5.3,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.4%，獨贏5.3）；基本面參考排名第4；近5仗0勝、3次入三甲（4/2/2/2/4）；7檔、負126磅、評分51，巴度／伍鵬志；落飛標籤無明顯變化（參考點20:02至今-0.06個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "同心",
         "market_prob": 12.0,
         "market_rank": 4,
         "place_prob": 36.8,
         "fundamental_rank": 5,
         "odds": 6.8,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.0%，獨贏6.8）；基本面參考排名第5；近5仗1勝、3次入三甲（6/2/2/6/1）；6檔、負125磅、評分50，何澤堯／呂健威；落飛標籤無明顯變化（參考點20:02至今+0.13個百分點）；爆冷訊號：入三甲概率37%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "有財有勢",
         "market_prob": 10.6,
         "market_rank": 5,
         "place_prob": 33.1,
         "fundamental_rank": 8,
         "odds": 7.7,
         "place_odds": 2.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.6%，獨贏7.7）；基本面參考排名第8；近5仗0勝、0次入三甲（10/6/10/5/8）；5檔、負133磅、評分58，黎應揚／蔡約翰；落飛標籤無明顯變化（參考點20:02至今-0.18個百分點）；爆冷訊號：入三甲概率33%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至20:07，20:12發出，距開跑2分36秒）：市場頭5名單同初步版相同（三甲主力6號、4號、8號，冷門備選9號、3號）。初步版至今最大升幅係4號勤德天下（+2.66個百分點）。6號知道穩勝獨贏3.9、市場勝率20.9%。獨贏池HK$8,154,921、位置池HK$7,391,840；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第4場：6號知道穩勝補上（潘頓、133磅，基線已載）。無新退出、無換騎師（racing.hkjc.com，20:07-20:08讀取；第4至9場無新事項）。",
       "data_as_of": "2026-12-29T20:07:00+08:00",
       "issued_at": "2026-12-29T20:12:23+08:00"
      }
     ],
     "race_info": "筲箕灣讓賽 1650米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 6,
      "winner_name": "知道穩勝",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍6號知道穩勝屬三甲主力（臨場排名第1、基本面參考第1、最終賠率3.2），頭4名：6號知道穩勝（三甲主力）、5號鵲橋飛昇（名單外）、4號勤德天下（三甲主力）、12號精彩勇將（名單外）；名單馬名次：6號第1、4號第3、8號第10、9號第5、3號第7。累計44場：三甲主力命中26場（59.1%，基線60.9%）、3+2覆蓋31場（70.5%，基線78.7%）、冷門備選5、落飛留意0、名單外13。冷門備選入三甲率25/88（28.4%），三甲主力入三甲率65/132（49.2%）。基本面與市場配對log loss差總和+10.7534（44場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.290、原始z=-3.290、修正門檻2.394、修正後p=0.0030，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計14.5勝對預期13.231勝（n=122）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 6號知道穩勝；2: 5號鵲橋飛昇；3: 4號勤德天下；4: 12號精彩勇將；5: 9號同心；6: 2號勝本善；7: 3號有財有勢；8: 1號龍虎精神；9: 10號東方寶寶；10: 8號金駒永騰；11: 11號辣得爽利；12: 7號順天從人",
      "note": "冠軍6號知道穩勝（三甲主力、臨場第1、快照獨贏3.9、最終3.2，獨贏派32.00）勝出；頭4名依次6號知道穩勝（三甲主力）、5號鵲橋飛昇（名單外）、4號勤德天下（三甲主力）、12號精彩勇將（名單外）。名單馬名次：6號第1、4號第3、8號第10、9號第5、3號第7。臨場版log loss 1.5663、Brier 0.7170；初步版log loss 1.6592（冠軍初步排第1）；基本面參考log loss 1.8609、冠軍排第1。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回32.00、位置回29.00；名單互搭無中連贏；位置Q 4,6派25.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照20:07至最終賠率）：中落飛以上組別[4, 6, 10]實際1勝對快照預期0.435勝（n=3）；冠軍6號尾段由快照3.9至最終3.2；最終市場log loss 1.3707 對臨場版 1.5663。",
      "news_note": "無news_adj調整；更易事項第4場6號知道穩勝補上（潘頓、133磅，基線已載），無退出/換騎師。bet賽果頁同racing賽果頁20:23-20:26雙源一致（頭4名+派彩WIN/PLA/QIN/QPL全同），racing派彩欄由「預計派彩」改「派彩」、完整12名公佈；bet頁只列頭4名。20:22首讀第5場/更易事項為幻影錯頁數據已作廢，20:25補讀核對頁首+馬名吻合。",
      "rank_prelim": 1,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.566302,
      "logloss_correction": null,
      "logloss_market": 1.566302,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 6,
         "horse_name": "知道穩勝",
         "rank": 1,
         "pos": 1,
         "win_div": 32.0,
         "pla_div": 15.0
        },
        {
         "horse_no": 4,
         "horse_name": "勤德天下",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 14.0
        },
        {
         "horse_no": 8,
         "horse_name": "金駒永騰",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "同心",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "有財有勢",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          4,
          6
         ],
         "names": [
          "勤德天下",
          "知道穩勝"
         ],
         "div": 25.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 32.0,
        "payout_pla": 29.0,
        "payout_total": 61.0,
        "net": -39.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 5,
     "start_time_hkt": "20:45",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "鄉村威龍",
         "market_prob": 21.4,
         "market_rank": 1,
         "place_prob": 55.9,
         "fundamental_rank": 1,
         "odds": 3.8,
         "place_odds": 1.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.4%，獨贏3.8）；基本面參考排名第1；近5仗1勝、4次入三甲（3/5/2/2/1）；4檔、負133磅、評分58，艾兆禮／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 8,
         "horse_name": "路路勁",
         "market_prob": 13.6,
         "market_rank": 2,
         "place_prob": 39.9,
         "fundamental_rank": 6,
         "odds": 6.0,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.6%，獨贏6.0）；基本面參考排名第6；近5仗0勝、2次入三甲（8/9/9/3/2）；7檔、負125磅、評分50，紀仁安／羅富全",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "星球勇士",
         "market_prob": 12.5,
         "market_rank": 3,
         "place_prob": 37.4,
         "fundamental_rank": 2,
         "odds": 6.5,
         "place_odds": 3.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.5%，獨贏6.5）；基本面參考排名第2；近5仗1勝、4次入三甲（1/2/2/8/3）；8檔、負135磅、評分60，艾道拿／大衛希斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "飛來閃耀",
         "market_prob": 10.9,
         "market_rank": 4,
         "place_prob": 33.2,
         "fundamental_rank": 3,
         "odds": 7.5,
         "place_odds": 4.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.9%，獨贏7.5）；基本面參考排名第3；近5仗0勝、3次入三甲（3/11/10/3/3）；9檔、負129磅、評分54，潘頓／賀賢；爆冷訊號：基本面參考第3高過市場第4；入三甲概率33%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "凝聚美麗",
         "market_prob": 8.7,
         "market_rank": 5,
         "place_prob": 27.2,
         "fundamental_rank": 5,
         "odds": 9.4,
         "place_odds": 3.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.7%，獨贏9.4）；基本面參考排名第5；近5仗0勝、1次入三甲（5/2/9/8/10）；1檔、負126磅、評分51，巴度／甘敏斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$613,147、位置池HK$464,520，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "鄉村威龍",
         "market_prob": 22.8,
         "market_rank": 1,
         "place_prob": 58.8,
         "fundamental_rank": 1,
         "odds": 3.6,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.8%，獨贏3.6）；基本面參考排名第1；近5仗1勝、4次入三甲（3/5/2/2/1）；4檔、負133磅、評分58，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點20:31至今-0.61個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 8,
         "horse_name": "路路勁",
         "market_prob": 14.1,
         "market_rank": 2,
         "place_prob": 41.8,
         "fundamental_rank": 6,
         "odds": 5.8,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.1%，獨贏5.8）；基本面參考排名第6；近5仗0勝、2次入三甲（8/9/9/3/2）；7檔、負125磅、評分50，紀仁安／羅富全；落飛標籤無明顯變化（參考點20:31至今-1.02個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "星球勇士",
         "market_prob": 12.6,
         "market_rank": 3,
         "place_prob": 38.1,
         "fundamental_rank": 2,
         "odds": 6.5,
         "place_odds": 2.5,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.6%，獨贏6.5）；基本面參考排名第2；近5仗1勝、4次入三甲（1/2/2/8/3）；8檔、負135磅、評分60，艾道拿／大衛希斯；落飛標籤中落飛（參考點20:31至今+2.25個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "飛來閃耀",
         "market_prob": 11.2,
         "market_rank": 4,
         "place_prob": 34.6,
         "fundamental_rank": 3,
         "odds": 7.3,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.2%，獨贏7.3）；基本面參考排名第3；近5仗0勝、3次入三甲（3/11/10/3/3）；9檔、負129磅、評分54，潘頓／賀賢；落飛標籤無明顯變化（參考點20:31至今-0.46個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率35%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "凝聚美麗",
         "market_prob": 10.7,
         "market_rank": 5,
         "place_prob": 33.0,
         "fundamental_rank": 5,
         "odds": 7.7,
         "place_odds": 2.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（10.7%，獨贏7.7）；基本面參考排名第5；近5仗0勝、1次入三甲（5/2/9/8/10）；1檔、負126磅、評分51，巴度／甘敏斯；落飛標籤無明顯變化（參考點20:31至今-0.27個百分點）；爆冷訊號：入三甲概率33%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至20:36，20:37發出，距開跑7分08秒）：市場頭5名單同初步版相同（三甲主力2號、8號、1號，冷門備選5號、6號）。初步版至今最大升幅係6號凝聚美麗（+1.99個百分點）。2號鄉村威龍獨贏3.6、市場勝率22.8%。獨贏池HK$9,460,993、位置池HK$7,452,028；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第5場無事項；第6場11號歷勝將負121磅（29/12 17:56）；第7場4號極上芳華退出、凌登補上（黎應揚、135磅，27/12 15:04）；第8、9場無事項。無新退出/換騎師（racing.hkjc.com，20:37讀取）。",
       "data_as_of": "2026-12-29T20:36:00+08:00",
       "issued_at": "2026-12-29T20:37:51+08:00"
      }
     ],
     "race_info": "北角讓賽 1000米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 2,
      "winner_name": "鄉村威龍",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍2號鄉村威龍屬三甲主力（臨場排名第1、基本面參考第1、最終賠率4.6），頭4名：2號鄉村威龍（三甲主力）、8號路路勁（三甲主力）、6號凝聚美麗（冷門備選）、7號友駿同心（名單外）；名單馬名次：2號第1、8號第2、1號第7、5號第6、6號第3。累計45場：三甲主力命中27場（60.0%，基線60.9%）、3+2覆蓋32場（71.1%，基線78.7%）、冷門備選5、落飛留意0、名單外13。冷門備選入三甲率26/90（28.9%），三甲主力入三甲率67/135（49.6%）。基本面與市場配對log loss差總和+10.7177（45場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.268、原始z=-3.268、修正門檻2.394、修正後p=0.0032，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計14.5勝對預期13.442勝（n=124）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 2號鄉村威龍；2: 8號路路勁；3: 6號凝聚美麗；4: 7號友駿同心；5: 4號定風波；6: 5號飛來閃耀；7: 1號星球勇士；8: 9號贏得自在；9: 3號超強六十；10: 12號巨靈神；11: 10號發財金鞍；12: 11號馬運高",
      "note": "冠軍2號鄉村威龍（三甲主力、臨場第1、快照獨贏3.6、最終4.6，獨贏派46.00）勝出；頭4名依次2號鄉村威龍（三甲主力）、8號路路勁（三甲主力）、6號凝聚美麗（冷門備選）、7號友駿同心（名單外）。名單馬名次：2號第1、8號第2、1號第7、5號第6、6號第3。臨場版log loss 1.4790、Brier 0.6735；初步版log loss 1.5398（冠軍初步排第1）；基本面參考log loss 1.4433、冠軍排第1。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回46.00、位置回62.00；名單互搭中連贏2,8派146.00；位置Q 2,8派53.00、2,6派70.00、6,8派99.50（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[1]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照20:36至最終賠率）：中落飛以上組別[1, 11]實際0勝對快照預期0.211勝（n=2）；冠軍2號尾段由快照3.6至最終4.6；最終市場log loss 1.7251 對臨場版 1.4790。",
      "news_note": "無news_adj調整。bet賽果頁（21:09讀取）同racing賽果頁（21:10讀取）雙源一致：頭4名、WIN/PLA/QIN/QPL派彩全同，兩頁均無預計派彩/臨時標記；完整12名次同最終賠率由racing頁讀取。第6場更正檢查21:10：21:03後無新退出/後備補上/換騎師，最新仍係11號歷勝120磅（20:53），排位表12匹同基線一致，後備未補上。",
      "rank_prelim": 1,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.478954,
      "logloss_correction": null,
      "logloss_market": 1.478954,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "鄉村威龍",
         "rank": 1,
         "pos": 1,
         "win_div": 46.0,
         "pla_div": 17.5
        },
        {
         "horse_no": 8,
         "horse_name": "路路勁",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 22.0
        },
        {
         "horse_no": 1,
         "horse_name": "星球勇士",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "飛來閃耀",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "凝聚美麗",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 22.5
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          2,
          8
         ],
         "names": [
          "鄉村威龍",
          "路路勁"
         ],
         "div": 146.0
        },
        {
         "type": "QPL",
         "horses": [
          2,
          8
         ],
         "names": [
          "鄉村威龍",
          "路路勁"
         ],
         "div": 53.0
        },
        {
         "type": "QPL",
         "horses": [
          2,
          6
         ],
         "names": [
          "鄉村威龍",
          "凝聚美麗"
         ],
         "div": 70.0
        },
        {
         "type": "QPL",
         "horses": [
          6,
          8
         ],
         "names": [
          "凝聚美麗",
          "路路勁"
         ],
         "div": 99.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 46.0,
        "payout_pla": 62.0,
        "payout_total": 108.0,
        "net": 8.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 6,
     "start_time_hkt": "21:15",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "蓮冠皇",
         "market_prob": 26.9,
         "market_rank": 1,
         "place_prob": 64.8,
         "fundamental_rank": 4,
         "odds": 2.9,
         "place_odds": 1.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（26.9%，獨贏2.9）；基本面參考排名第4；近5仗0勝、1次入三甲（7/5/9/3/7）；7檔、負135磅、評分58，黎應揚／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "環球英雄",
         "market_prob": 11.8,
         "market_rank": 2,
         "place_prob": 36.1,
         "fundamental_rank": 2,
         "odds": 6.6,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.8%，獨贏6.6）；基本面參考排名第2；近5仗0勝、2次入三甲（6/2/4/5/2）；9檔、負132磅、評分55，麥文堅／大衛希斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "鴻圖新星",
         "market_prob": 10.0,
         "market_rank": 3,
         "place_prob": 31.3,
         "fundamental_rank": 5,
         "odds": 7.8,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.0%，獨贏7.8）；基本面參考排名第5；近5仗0勝、1次入三甲（7/6/7/8/3）；5檔、負130磅、評分53，艾道拿／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 2,
         "horse_name": "靖哥哥",
         "market_prob": 9.4,
         "market_rank": 4,
         "place_prob": 29.7,
         "fundamental_rank": 1,
         "odds": 8.3,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.4%，獨贏8.3）；基本面參考排名第1；近5仗2勝、5次入三甲（2/2/1/1/2）；1檔、負132磅、評分55，袁幸堯／甘敏斯；爆冷訊號：基本面參考第1高過市場第4；入三甲概率30%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "文明福星",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 26.6,
         "fundamental_rank": 11,
         "odds": 9.4,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.4）；基本面參考排名第11；近5仗0勝、0次入三甲（11/10/8/4/10）；10檔、負123磅、評分46，班德禮／丁冠豪；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,561,805、位置池HK$1,012,698，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "靖哥哥",
         "market_prob": 37.0,
         "market_rank": 1,
         "place_prob": 78.9,
         "fundamental_rank": 1,
         "odds": 2.2,
         "place_odds": 1.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（37.0%，獨贏2.2）；基本面參考排名第1；近5仗2勝、5次入三甲（2/2/1/1/2）；1檔、負132磅、評分55，袁幸堯／甘敏斯；落飛標籤無明顯變化（參考點20:57至今-1.50個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 10,
         "horse_name": "牛精新星",
         "market_prob": 14.8,
         "market_rank": 2,
         "place_prob": 47.0,
         "fundamental_rank": 12,
         "odds": 5.5,
         "place_odds": 2.2,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.8%，獨贏5.5）；基本面參考排名第12；近5仗0勝、0次入三甲（10/10/11/8/6）；4檔、負120磅、評分43，杜苑欣／告東尼；落飛標籤無明顯變化（參考點20:57至今-0.17個百分點）",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "領袖勁力",
         "market_prob": 9.4,
         "market_rank": 3,
         "place_prob": 32.3,
         "fundamental_rank": 3,
         "odds": 8.7,
         "place_odds": 1.6,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.4%，獨贏8.7）；基本面參考排名第3；近5仗2勝、3次入三甲（4/12/3/1/1）；2檔、負129磅、評分52，巴度／徐雨石；落飛標籤輕微受注（參考點20:57至今+1.02個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "鴻圖新星",
         "market_prob": 7.4,
         "market_rank": 4,
         "place_prob": 26.2,
         "fundamental_rank": 5,
         "odds": 11,
         "place_odds": 4.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（7.4%，獨贏11）；基本面參考排名第5；近5仗0勝、1次入三甲（7/6/7/8/3）；5檔、負130磅、評分53，艾道拿／蔡約翰；落飛標籤無明顯變化（參考點20:57至今+0.05個百分點）；爆冷訊號：入三甲概率26%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 1,
         "horse_name": "蓮冠皇",
         "market_prob": 6.8,
         "market_rank": 5,
         "place_prob": 24.2,
         "fundamental_rank": 4,
         "odds": 12,
         "place_odds": 4.3,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.8%，獨贏12）；基本面參考排名第4；近5仗0勝、1次入三甲（7/5/9/3/7）；7檔、負135磅、評分58，黎應揚／廖康銘；落飛標籤無明顯變化（參考點20:57至今+0.05個百分點）；爆冷訊號：基本面參考第4高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至21:04，21:05發出，距開跑9分19秒）：市場頭5同初步版有變（初步版[1, 2, 3, 6, 9]→臨場[1, 2, 6, 8, 10]）（三甲主力2號、10號、8號，冷門備選6號、1號）。初步版至今最大升幅係2號靖哥哥（+27.57個百分點）。2號靖哥哥獨贏2.2、市場勝率37.0%。獨贏池HK$10,057,283、位置池HK$9,051,304；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：11號120磅，其餘基線值。更易事項第6場：11號歷勝將負120磅（29/12 20:53，取代17:56嘅121磅；20:58讀取核實）；7號駿驃第一改配梁家俊（27/12 13:25，基線已載）。21:03再讀更易事項頁未見第6場新退出/後備補上/換騎師（該頁第7-9場條目馬名同今晚基線不符，疑屬其他賽日條目，未作事實採用，下一輪再核實）。",
       "data_as_of": "2026-12-29T21:04:00+08:00",
       "issued_at": "2026-12-29T21:05:40+08:00"
      }
     ],
     "race_info": "寶琳讓賽（第一組） 1200米 第四班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 7,
      "winner_name": "駿驃第一",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍7號駿驃第一屬名單外（臨場排名第7、基本面參考第7、最終賠率14.0），頭4名：7號駿驃第一（名單外）、3號環球英雄（名單外）、12號勝多多（名單外）、6號鴻圖新星（冷門備選）；名單馬名次：2號第8、10號第10、8號第7、6號第4、1號第5。累計46場：三甲主力命中27場（58.7%，基線60.9%）、3+2覆蓋32場（69.6%，基線78.7%）、冷門備選5、落飛留意0、名單外14。冷門備選入三甲率26/92（28.3%），三甲主力入三甲率67/138（48.6%）。基本面與市場配對log loss差總和+10.5516（46場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.194、原始z=-3.194、修正門檻2.394、修正後p=0.0042，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計14.5勝對預期13.663勝（n=128）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 7號駿驃第一；2: 3號環球英雄；3: 12號勝多多；4: 6號鴻圖新星；5: 1號蓮冠皇；6: 9號文明福星；7: 8號領袖勁力；8: 2號靖哥哥；9: 11號歷勝；10: 10號牛精新星；11: 4號駿毅快車；12: 5號智勝一籌",
      "note": "冠軍7號駿驃第一（名單外、臨場第7、快照獨贏16、最終14.0，獨贏派149.50）勝出；頭4名依次7號駿驃第一（名單外）、3號環球英雄（名單外）、12號勝多多（名單外）、6號鴻圖新星（冷門備選）。名單馬名次：2號第8、10號第10、8號第7、6號第4、1號第5。臨場版log loss 2.9790、Brier 1.0858；初步版log loss 2.6453（冠軍初步排第6）；基本面參考log loss 2.8128、冠軍排第7。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回0.00；名單互搭無中連贏；位置Q無名單互搭命中（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照21:04至最終賠率）：中落飛以上組別[3, 4, 5, 8]實際0勝對快照預期0.221勝（n=4）；冠軍7號尾段由快照16至最終14.0；最終市場log loss 2.8478 對臨場版 2.9790。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第6場無退出/換騎師條目（21:25/21:33核實）。",
      "rank_prelim": 6,
      "rank_live": 7,
      "rank_correction": null,
      "rank_market": 7,
      "logloss_live": 2.978954,
      "logloss_correction": null,
      "logloss_market": 2.978954,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "靖哥哥",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 10,
         "horse_name": "牛精新星",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "領袖勁力",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "鴻圖新星",
         "rank": 4,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "蓮冠皇",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 0,
        "payout_total": 0,
        "net": -100
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 7,
     "start_time_hkt": "21:50",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "金錢遊戲",
         "market_prob": 29.9,
         "market_rank": 1,
         "place_prob": 70.0,
         "fundamental_rank": 4,
         "odds": 2.7,
         "place_odds": 1.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（29.9%，獨贏2.7）；基本面參考排名第4；近5仗0勝、3次入三甲（6/10/2/2/2）；7檔、負121磅、評分66，潘頓／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "風將",
         "market_prob": 16.5,
         "market_rank": 2,
         "place_prob": 48.4,
         "fundamental_rank": 3,
         "odds": 4.9,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.5%，獨贏4.9）；基本面參考排名第3；近4仗1勝、2次入三甲（5/10/W/1/2）；4檔、負129磅、評分74，麥文堅／告東尼",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "細水長流",
         "market_prob": 10.8,
         "market_rank": 3,
         "place_prob": 34.5,
         "fundamental_rank": 9,
         "odds": 7.5,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.8%，獨贏7.5）；基本面參考排名第9；近5仗0勝、1次入三甲（4/6/3/4/5）；6檔、負122磅、評分67，艾兆禮／蔡約翰",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "哥倫布",
         "market_prob": 7.3,
         "market_rank": 4,
         "place_prob": 24.6,
         "fundamental_rank": 8,
         "odds": 11,
         "place_odds": 3.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（7.3%，獨贏11）；基本面參考排名第8；近5仗1勝、2次入三甲（2/5/1/9/6）；8檔、負121磅、評分66，黃智弘／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率25%",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 10,
         "horse_name": "紫辰之星",
         "market_prob": 6.7,
         "market_rank": 5,
         "place_prob": 22.7,
         "fundamental_rank": 12,
         "odds": 12,
         "place_odds": 3.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.7%，獨贏12）；基本面參考排名第12；近5仗0勝、1次入三甲（4/12/3/5/4）；12檔、負120磅、評分65，紀仁安／韋達；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率23%",
         "risk": "基本面參考只排第12，同市場睇法有分歧；12檔偏外，跑馬地要蝕位"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$188,217、位置池HK$111,776，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "金錢遊戲",
         "market_prob": 31.4,
         "market_rank": 1,
         "place_prob": 74.5,
         "fundamental_rank": 4,
         "odds": 2.6,
         "place_odds": 1.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（31.4%，獨贏2.6）；基本面參考排名第4；近5仗0勝、3次入三甲（6/10/2/2/2）；7檔、負121磅、評分66，潘頓／廖康銘；落飛標籤無明顯變化（參考點21:37至今-1.24個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "風將",
         "market_prob": 24.0,
         "market_rank": 2,
         "place_prob": 65.3,
         "fundamental_rank": 3,
         "odds": 3.4,
         "place_odds": 1.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（24.0%，獨贏3.4）；基本面參考排名第3；近5仗1勝、2次入三甲（5/10/W/1/2）；4檔、負129磅、評分74，麥文堅／告東尼；落飛標籤無明顯變化（參考點21:37至今+0.01個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "細水長流",
         "market_prob": 13.2,
         "market_rank": 3,
         "place_prob": 43.4,
         "fundamental_rank": 9,
         "odds": 6.2,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.2%，獨贏6.2）；基本面參考排名第9；近5仗0勝、1次入三甲（4/6/3/4/5）；6檔、負122磅、評分67，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點21:37至今+0.21個百分點）",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 12,
         "horse_name": "卓越蒨鋒",
         "market_prob": 5.4,
         "market_rank": 4,
         "place_prob": 19.9,
         "fundamental_rank": 7,
         "odds": 15,
         "place_odds": 3.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（5.4%，獨贏15）；基本面參考排名第7；近5仗1勝、3次入三甲（8/2/2/1/W）；3檔、負117磅、評分62，巴度／黎昭昇；落飛標籤無明顯變化（參考點21:37至今+0.34個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "天時威威",
         "market_prob": 4.8,
         "market_rank": 5,
         "place_prob": 17.7,
         "fundamental_rank": 10,
         "odds": 17,
         "place_odds": 4.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（4.8%，獨贏17）；基本面參考排名第10；近4仗0勝、1次入三甲（7/13/3/5）；9檔、負121磅、評分66，蔡明紹／徐雨石；落飛標籤無明顯變化（參考點21:37至今+0.00個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至21:42，21:42發出，距開跑7分17秒）：市場頭5同初步版有變（初步版[3, 5, 6, 7, 10]→臨場[3, 5, 7, 8, 12]）（三甲主力7號、3號、5號，冷門備選12號、8號）。初步版至今最大升幅係3號風將（+7.53個百分點）。7號金錢遊戲獨贏2.6、市場勝率31.4%。獨贏池HK$12,503,269、位置池HK$9,008,757；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第7場只有27/12 15:04三項（極上芳華退出、凌登補上、黎應揚策騎、負135磅，基線已含）；21:42再讀並無新退出/換騎/負磅條目，WP頁4號騎師顯示黎應揚，無更正觸發。賠率並列：32.0倍2號、9號（排名10/11）；20.0倍4號、6號、10號（排名6/7/8）。",
       "data_as_of": "2026-12-29T21:42:00+08:00",
       "issued_at": "2026-12-29T21:42:42+08:00"
      }
     ],
     "race_info": "堅尼地城讓賽 1650米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 7,
      "winner_name": "金錢遊戲",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍7號金錢遊戲屬三甲主力（臨場排名第1、基本面參考第4、最終賠率2.8），頭4名：7號金錢遊戲（三甲主力）、10號紫辰之星（名單外）、8號天時威威（冷門備選）、9號勁進駒（名單外）；名單馬名次：7號第1、3號第7、5號第11、12號第6、8號第3。累計47場：三甲主力命中28場（59.6%，基線60.9%）、3+2覆蓋33場（70.2%，基線78.7%）、冷門備選5、落飛留意0、名單外14。冷門備選入三甲率27/94（28.7%），三甲主力入三甲率68/141（48.2%）。基本面與市場配對log loss差總和+11.6936（47場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.412、原始z=-3.412、修正門檻2.394、修正後p=0.0019，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計14.5勝對預期13.740勝（n=131）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 7號金錢遊戲；2: 10號紫辰之星；3: 8號天時威威；4: 9號勁進駒；5: 4號凌登；6: 12號卓越蒨鋒；7: 3號風將；8: 11號小丰匠；9: 2號中國心；10: 1號將義；11: 5號細水長流；12: 6號哥倫布",
      "note": "冠軍7號金錢遊戲（三甲主力、臨場第1、快照獨贏2.6、最終2.8，獨贏派28.00）勝出；頭4名依次7號金錢遊戲（三甲主力）、10號紫辰之星（名單外）、8號天時威威（冷門備選）、9號勁進駒（名單外）。名單馬名次：7號第1、3號第7、5號第11、12號第6、8號第3。臨場版log loss 1.1587、Brier 0.5582；初步版log loss 1.2072（冠軍初步排第1）；基本面參考log loss 2.3008、冠軍排第4。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回28.00、位置回58.50；名單互搭無中連贏；位置Q 7,8派90.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照21:42至最終賠率）：中落飛以上組別[2, 10, 11]實際0勝對快照預期0.077勝（n=3）；冠軍7號尾段由快照2.6至最終2.8；最終市場log loss 1.2276 對臨場版 1.1587。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第7場凌登補上已於初步版基線記錄，無名單內退出/換騎師觸發更正。",
      "rank_prelim": 1,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 1.158709,
      "logloss_correction": null,
      "logloss_market": 1.158709,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 7,
         "horse_name": "金錢遊戲",
         "rank": 1,
         "pos": 1,
         "win_div": 28.0,
         "pla_div": 13.0
        },
        {
         "horse_no": 3,
         "horse_name": "風將",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "細水長流",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "卓越蒨鋒",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "天時威威",
         "rank": 5,
         "pos": 3,
         "win_div": null,
         "pla_div": 45.5
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          7,
          8
         ],
         "names": [
          "金錢遊戲",
          "天時威威"
         ],
         "div": 90.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 28.0,
        "payout_pla": 58.5,
        "payout_total": 86.5,
        "net": -13.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 8,
     "start_time_hkt": "22:20",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "俏眼光",
         "market_prob": 18.9,
         "market_rank": 1,
         "place_prob": 50.4,
         "fundamental_rank": 5,
         "odds": 4.2,
         "place_odds": 1.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.9%，獨贏4.2）；基本面參考排名第5；近5仗0勝、0次入三甲（12/5/4/7/6）；3檔、負135磅、評分79，麥文堅／蔡約翰",
         "risk": "基本面參考只排第5，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "馬達",
         "market_prob": 13.0,
         "market_rank": 2,
         "place_prob": 37.8,
         "fundamental_rank": 4,
         "odds": 6.1,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.0%，獨贏6.1）；基本面參考排名第4；近5仗0勝、1次入三甲（12/8/6/2/10）；9檔、負131磅、評分75，田泰安／巫偉傑",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "天賦之才",
         "market_prob": 11.0,
         "market_rank": 3,
         "place_prob": 32.9,
         "fundamental_rank": 12,
         "odds": 7.2,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.0%，獨贏7.2）；基本面參考排名第12；近1仗0勝、0次入三甲（9）；1檔、負122磅、評分66，楊明綸／蘇偉賢",
         "risk": "基本面參考只排第12，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "好節拍",
         "market_prob": 9.9,
         "market_rank": 4,
         "place_prob": 30.0,
         "fundamental_rank": 1,
         "odds": 8.0,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.9%，獨贏8.0）；基本面參考排名第1；近5仗2勝、2次入三甲（1/1/10/8/7）；7檔、負130磅、評分74，黎應揚／沈集成；爆冷訊號：基本面參考第1高過市場第4；入三甲概率30%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "輝灑自如",
         "market_prob": 8.8,
         "market_rank": 5,
         "place_prob": 27.1,
         "fundamental_rank": 6,
         "odds": 9.0,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.8%，獨贏9.0）；基本面參考排名第6；近5仗1勝、2次入三甲（9/8/1/3/5）；10檔、負123磅、評分67，袁幸堯／姚本輝；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,104,083、位置池HK$734,016，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 5,
         "horse_name": "何方來聲",
         "market_prob": 41.0,
         "market_rank": 1,
         "place_prob": 83.1,
         "fundamental_rank": 2,
         "odds": 2.0,
         "place_odds": 1.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（41.0%，獨贏2.0）；基本面參考排名第2；近4仗0勝、3次入三甲（4/3/2/2）；11檔、負124磅、評分68，潘頓／告東尼；落飛標籤中落飛（參考點21:51至今+8.52個百分點）",
         "risk": "11檔偏外，跑馬地外檔要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "俏眼光",
         "market_prob": 13.7,
         "market_rank": 2,
         "place_prob": 45.9,
         "fundamental_rank": 5,
         "odds": 6.0,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.7%，獨贏6.0）；基本面參考排名第5；近5仗0勝、0次入三甲（12/5/4/7/6）；3檔、負135磅、評分79，麥文堅／蔡約翰；落飛標籤無明顯變化（參考點21:51至今-0.34個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "禾道豐",
         "market_prob": 8.6,
         "market_rank": 3,
         "place_prob": 31.4,
         "fundamental_rank": 7,
         "odds": 9.5,
         "place_odds": 2.6,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（8.6%，獨贏9.5）；基本面參考排名第7；近5仗1勝、1次入三甲（1/W/8/11/5）；4檔、負121磅、評分65，艾兆禮／方嘉柏；落飛標籤退熱（參考點21:51至今-2.50個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧；參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "創寶駒",
         "market_prob": 7.5,
         "market_rank": 4,
         "place_prob": 27.6,
         "fundamental_rank": 8,
         "odds": 11,
         "place_odds": 1.9,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（7.5%，獨贏11）；基本面參考排名第8；近5仗1勝、3次入三甲（4/2/5/2/1）；5檔、負119磅、評分63，巴度／黎昭昇；落飛標籤退熱（參考點21:51至今-2.70個百分點）；爆冷訊號：入三甲概率28%唔低",
         "risk": "基本面參考只排第8，同市場睇法有分歧；參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 5,
         "horse_no": 12,
         "horse_name": "自動自覺",
         "market_prob": 7.5,
         "market_rank": 5,
         "place_prob": 27.6,
         "fundamental_rank": 11,
         "odds": 11,
         "place_odds": 3.7,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.5%，獨贏11）；基本面參考排名第11；近5仗0勝、0次入三甲（5/11/8/11/8）；6檔、負117磅、評分61，杜苑欣／羅富全；落飛標籤中落飛（參考點21:51至今+2.38個百分點）；爆冷訊號：入三甲概率28%唔低；落飛標籤中落飛",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至22:18，22:21發出，距開跑-2分30秒，遲發披露）：市場頭5同初步版有變（初步版[1, 2, 3, 6, 7]→臨場[1, 5, 8, 10, 12]）（三甲主力5號、1號、8號，冷門備選10號、12號）。初步版至今最大升幅係5號何方來聲（+35.37個百分點）。5號何方來聲獨贏2.0、市場勝率41.0%。獨贏池HK$16,584,026、位置池HK$12,972,195；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：11號115磅，其餘基線值。更易事項第8場：11號黃金大亨將負115磅（29/12 22:00），已按115磅記錄；WP頁顯示117磅，兩處不一致照錄、以更易事項為準。無退出/後備補上/換騎師。彩池數字為約22:20再讀（賠率快照22:18，彩池時間不同）。本輪瀏覽器首讀第8/9場回報錯誤場次數字已作廢，重讀核對基線後臨場版遲發（開跑22:20，快照22:18開跑前），margin負數全日總結披露。賠率並列：11.0倍10號、12號（排名4/5）。",
       "data_as_of": "2026-12-29T22:18:00+08:00",
       "issued_at": "2026-12-29T22:21:30+08:00"
      }
     ],
     "race_info": "柴灣讓賽（第二組） 1200米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 5,
      "winner_name": "何方來聲",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍5號何方來聲屬三甲主力（臨場排名第1、基本面參考第2、最終賠率1.6），頭4名：5號何方來聲（三甲主力）、1號俏眼光（三甲主力）、10號創寶駒（冷門備選）、2號馬達（名單外）；名單馬名次：5號第1、1號第2、8號第9、10號第3、12號第11。累計48場：三甲主力命中29場（60.4%，基線60.9%）、3+2覆蓋34場（70.8%，基線78.7%）、冷門備選5、落飛留意0、名單外14。冷門備選入三甲率28/96（29.2%），三甲主力入三甲率70/144（48.6%）。基本面與市場配對log loss差總和+12.8090（48場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.624、原始z=-3.624、修正門檻2.394、修正後p=0.0009，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計15.5勝對預期14.225勝（n=133）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": true,
      "winner_in_list": true,
      "placements": "1: 5號何方來聲；2: 1號俏眼光；3: 10號創寶駒；4: 2號馬達；5: 4號朗日自強；6: 3號好節拍；7: 6號輝灑自如；8: 11號黃金大亨；9: 8號禾道豐；10: 7號天賦之才；11: 12號自動自覺；12: 9號開心福星",
      "note": "冠軍5號何方來聲（三甲主力、臨場第1、快照獨贏2.0、最終1.6，獨贏派16.50）勝出；頭4名依次5號何方來聲（三甲主力）、1號俏眼光（三甲主力）、10號創寶駒（冷門備選）、2號馬達（名單外）。名單馬名次：5號第1、1號第2、8號第9、10號第3、12號第11。臨場版log loss 0.8906、Brier 0.3922；初步版log loss 2.8703（冠軍初步排第9）；基本面參考log loss 2.0059、冠軍排第2。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回16.50、位置回53.50；名單互搭中連贏1,5派100.00；位置Q 1,5派41.50、5,10派23.00、1,10派91.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[5, 12]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照22:18至最終賠率）：中落飛以上組別[5, 10]實際1勝對快照預期0.485勝（n=2）；冠軍5號尾段由快照2.0至最終1.6；最終市場log loss 0.6966 對臨場版 0.8906。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第8場11號黃金大亨負115磅已於臨場版記錄，無名單內退出/換騎師觸發更正。雙源核對：bet賽果頁頭4名同派彩與racing localresults一致；瀏覽器回報之第5名後名次/最終賠率與racing頁原文不符，已作廢，改用racing頁原文名次同最終賠率。",
      "rank_prelim": 9,
      "rank_live": 1,
      "rank_correction": null,
      "rank_market": 1,
      "logloss_live": 0.890567,
      "logloss_correction": null,
      "logloss_market": 0.890567,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 5,
         "horse_name": "何方來聲",
         "rank": 1,
         "pos": 1,
         "win_div": 16.5,
         "pla_div": 11.0
        },
        {
         "horse_no": 1,
         "horse_name": "俏眼光",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 22.0
        },
        {
         "horse_no": 8,
         "horse_name": "禾道豐",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 10,
         "horse_name": "創寶駒",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 20.5
        },
        {
         "horse_no": 12,
         "horse_name": "自動自覺",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          1,
          5
         ],
         "names": [
          "俏眼光",
          "何方來聲"
         ],
         "div": 100.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          5
         ],
         "names": [
          "俏眼光",
          "何方來聲"
         ],
         "div": 41.5
        },
        {
         "type": "QPL",
         "horses": [
          5,
          10
         ],
         "names": [
          "何方來聲",
          "創寶駒"
         ],
         "div": 23.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          10
         ],
         "names": [
          "俏眼光",
          "創寶駒"
         ],
         "div": 91.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 16.5,
        "payout_pla": 53.5,
        "payout_total": 70.0,
        "net": -30.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 9,
     "start_time_hkt": "22:55",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 8,
         "horse_name": "傑出雷霆",
         "market_prob": 17.4,
         "market_rank": 1,
         "place_prob": 47.4,
         "fundamental_rank": 4,
         "odds": 4.6,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（17.4%，獨贏4.6）；基本面參考排名第4；近5仗0勝、3次入三甲（3/8/6/3/3）；6檔、負126磅、評分67，田泰安／呂健威",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "加州本事",
         "market_prob": 13.6,
         "market_rank": 2,
         "place_prob": 39.0,
         "fundamental_rank": 2,
         "odds": 5.9,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.6%，獨贏5.9）；基本面參考排名第2；近5仗2勝、2次入三甲（5/6/9/1/1）；9檔、負135磅、評分76，杜苑欣／巫偉傑",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "踏雪尋梅",
         "market_prob": 10.8,
         "market_rank": 3,
         "place_prob": 32.3,
         "fundamental_rank": 1,
         "odds": 7.4,
         "place_odds": 2.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.8%，獨贏7.4）；基本面參考排名第1；近5仗3勝、4次入三甲（1/1/1/2/6）；8檔、負135磅、評分76，奧爾民／韋達",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "贏完又贏",
         "market_prob": 9.8,
         "market_rank": 4,
         "place_prob": 29.6,
         "fundamental_rank": 10,
         "odds": 8.2,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.8%，獨贏8.2）；基本面參考排名第10；近5仗1勝、1次入三甲（11/12/12/5/1）；4檔、負121磅、評分62，巫顯東／沈集成；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率30%",
         "risk": "基本面參考只排第10，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "使命必得",
         "market_prob": 9.3,
         "market_rank": 5,
         "place_prob": 28.4,
         "fundamental_rank": 3,
         "odds": 8.6,
         "place_odds": 2.9,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（9.3%，獨贏8.6）；基本面參考排名第3；近2仗1勝、2次入三甲（2/1）；2檔、負124磅、評分65，蔡明紹／甘敏斯；爆冷訊號：基本面參考第3高過市場第5；入三甲概率28%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$982,516、位置池HK$660,774，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2026-12-29T16:36+08:00",
       "issued_at": "2026-12-29T16:39:12+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 8,
         "horse_name": "傑出雷霆",
         "market_prob": 15.7,
         "market_rank": 1,
         "place_prob": 43.9,
         "fundamental_rank": 4,
         "odds": 5.2,
         "place_odds": 2.1,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（15.7%，獨贏5.2）；基本面參考排名第4；近5仗0勝、3次入三甲（3/8/6/3/3）；6檔、負126磅、評分67，田泰安／呂健威；落飛標籤輕微受注（參考點22:21至今+1.17個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "踏雪尋梅",
         "market_prob": 12.8,
         "market_rank": 2,
         "place_prob": 37.2,
         "fundamental_rank": 1,
         "odds": 6.4,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.8%，獨贏6.4）；基本面參考排名第1；近5仗3勝、4次入三甲（1/1/1/2/6）；8檔、負135磅、評分76，奧爾民／韋達；落飛標籤無明顯變化（參考點22:21至今-0.59個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "加州本事",
         "market_prob": 12.6,
         "market_rank": 3,
         "place_prob": 36.8,
         "fundamental_rank": 2,
         "odds": 6.5,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.6%，獨贏6.5）；基本面參考排名第2；近5仗2勝、2次入三甲（5/6/9/1/1）；9檔、負135磅、評分76，杜苑欣／巫偉傑；落飛標籤無明顯變化（參考點22:21至今+0.41個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 9,
         "horse_name": "使命必得",
         "market_prob": 11.2,
         "market_rank": 4,
         "place_prob": 33.3,
         "fundamental_rank": 3,
         "odds": 7.3,
         "place_odds": 3.4,
         "steam_label": "中落飛",
         "confidence": "低",
         "reason": "冷門備選：市場排名第4（11.2%，獨贏7.3）；基本面參考排名第3；近2仗1勝、2次入三甲（2/1）；2檔、負124磅、評分65，蔡明紹／甘敏斯；落飛標籤中落飛（參考點22:21至今+1.72個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率33%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "福星小子",
         "market_prob": 9.9,
         "market_rank": 5,
         "place_prob": 29.8,
         "fundamental_rank": 5,
         "odds": 8.3,
         "place_odds": 2.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.9%，獨贏8.3）；基本面參考排名第5；近5仗1勝、1次入三甲（10/9/9/1/11）；5檔、負131磅、評分72，麥文堅／蔡約翰；落飛標籤中落飛（參考點22:21至今+1.70個百分點）；爆冷訊號：入三甲概率30%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至22:47，22:49發出，距開跑5分58秒）：市場頭5同初步版有變（初步版[1, 2, 8, 9, 10]→臨場[1, 2, 3, 8, 9]）（三甲主力8號、2號、1號，冷門備選9號、3號）。初步版至今最大升幅係4號雪毽神駒（+2.09個百分點）。8號傑出雷霆獨贏5.2、市場勝率15.7%。獨贏池HK$9,156,809、位置池HK$8,096,825；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名12/12同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第9場「--」：無退出/後備補上/換騎師/負磅更改。開跑22:55（原定22:50）。賠率頁檔位/負磅/騎師/練馬師同基線一致（22:42及22:47兩讀）。",
       "data_as_of": "2026-12-29T22:47:00+08:00",
       "issued_at": "2026-12-29T22:49:01+08:00"
      }
     ],
     "race_info": "柴灣讓賽（第一組） 1200米 第三班",
     "runners_count": 12,
     "review": {
      "winner_horse_no": 10,
      "winner_name": "贏完又贏",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍10號贏完又贏屬名單外（臨場排名第7、基本面參考第10、最終賠率6.2），頭4名：10號贏完又贏（名單外）、8號傑出雷霆（三甲主力）、5號耀寶（名單外）、6號高士威勁（名單外）；名單馬名次：8號第2、2號第10、1號第12、9號第6、3號第5。累計49場：三甲主力命中29場（59.2%，基線60.9%）、3+2覆蓋34場（69.4%，基線78.7%）、冷門備選5、落飛留意0、名單外15。冷門備選入三甲率28/98（28.6%），三甲主力入三甲率71/147（48.3%）。基本面與市場配對log loss差總和+13.6362（49場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.812、原始z=-3.812、修正門檻2.394、修正後p=0.0004，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計16.5勝對預期14.530勝（n=137）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 10號贏完又贏；2: 8號傑出雷霆；3: 5號耀寶；4: 6號高士威勁；5: 3號福星小子；6: 9號使命必得；7: 7號得道猴王；8: 4號雪毽神駒；9: 11號風采人生；10: 2號踏雪尋梅；11: 12號活力禾道；12: 1號加州本事",
      "note": "冠軍10號贏完又贏（名單外、臨場第7、快照獨贏9.9、最終6.2，獨贏派62.50）勝出；頭4名依次10號贏完又贏（名單外）、8號傑出雷霆（三甲主力）、5號耀寶（名單外）、6號高士威勁（名單外）。名單馬名次：8號第2、2號第10、1號第12、9號第6、3號第5。臨場版log loss 2.4929、Brier 0.9394；初步版log loss 2.3244（冠軍初步排第4）；基本面參考log loss 3.3201、冠軍排第10。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回15.50；名單互搭無中連贏；位置Q無名單互搭命中（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[3, 9]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照22:47至最終賠率）：中落飛以上組別[6, 8, 10, 11]實際1勝對快照預期0.305勝（n=4）；冠軍10號尾段由快照9.9至最終6.2；最終市場log loss 2.0295 對臨場版 2.4929。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第9場「--」，無名單內退出/換騎師觸發更正；開跑延至22:55，臨場版22:49發出（margin 358秒）。雙源核對：bet賽果頁23:06首次出現，racing localresults 23:11由「預計派彩」轉正式派彩，兩邊頭4名同WIN/PLA/QIN/QPL派彩逐項一致，無暫定標示。",
      "rank_prelim": 4,
      "rank_live": 7,
      "rank_correction": null,
      "rank_market": 7,
      "logloss_live": 2.492862,
      "logloss_correction": null,
      "logloss_market": 2.492862,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 8,
         "horse_name": "傑出雷霆",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 15.5
        },
        {
         "horse_no": 2,
         "horse_name": "踏雪尋梅",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "加州本事",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "使命必得",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "福星小子",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 15.5,
        "payout_total": 15.5,
        "net": -84.5
       },
       "combo_data_missing": false
      }
     }
    }
   ],
   "summary": "2026-12-29（星期二）跑馬地夜賽全日總結（框架 v1.2 市場主導 3+2，紙上分析，9場全覆盤，賽果逐場雙源核實門檻通過，派彩齊 WIN/PLA/QIN/QPL；數字全部由 ledger 程式重算）：今日冠軍組別——三甲主力6場（R1 8號銳一（臨場第1）、R3 3號沙井之友（臨場第1）、R4 6號知道穩勝（臨場第1）、R5 2號鄉村威龍（臨場第1）、R7 7號金錢遊戲（臨場第1）、R8 5號何方來聲（臨場第1））、冷門備選1場（R2 8號雙子美麗（臨場第5））、落飛留意0場、名單外2場（R6 7號駿驃第一（臨場第7）、R9 10號贏完又贏（臨場第7））；首選（市場頭名）6/9命中。今日三甲主力覆蓋6/9（66.7%，回測基線60.9%），3+2覆蓋7/9（77.8%，基線78.7%）；名單馬入頭3名共18匹次。冷門備選入三甲率：今日6/18（33.3%），累計28/98（28.6%），入頭四累計38/98、贏6匹；三甲主力入三甲率今日12/27（44.4%），累計71/147（48.3%）（用戶2026-12-24批准加入，只加量度唔改3+2定義）。累計49場：三甲主力29場（59.2%對基線60.9%）、冷門備選5、落飛留意0、名單外15；3+2覆蓋34/49（69.4%對基線78.7%）；首選累計11/49。紙上ROI（每注$10、官方派彩）：首選獨贏-23.0%、3+2獨贏-13.8%、3+2位置-12.1%，仍為負，無優勢宣稱。挑戰者評估N=3（基本面配對差、尾段落飛、強落飛〔0匹未可測〕）：基本面改善z=-3.812、修正門檻2.394，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」，唔加權、唔改方向/3+2定義/決策點（改方向要達門檻加用戶批准）；尾段落飛累計16.5勝對預期14.530勝（n=137），只記錄。臨場版margin（開跑前秒數）：R1 339秒、R2 396秒、R3 384秒、R4 156秒、R5 428秒、R6 559秒、R7 437秒、R8 -90秒、R9 358秒。R8 margin -90秒（22:21:30發出、開跑22:20，遲發已披露；快照22:18、名單以快照為準，唔事後改）；其餘8場全部開跑前最少156秒發出。下一賽日預算：T-8 tick即刻抓取、目標T-3前發出留≥2分鐘，R8式遲發唔可重演。開跑時間今日第3場起順延5分鐘（19:45起）、第9場延至22:55，均以官方為準調整tick。無名單內退出/換騎師觸發臨場更正；強落飛全日0匹（無逐匹投注額，未可核實）；news_adj全日0。下一賽日：2027-01-01（星期五）沙田「好運1月1」11場，首場12:30（馬會賽馬新聞2026-12-29公佈，排位/賽道以官方排位表為準，每日準備工作核實）。工具寫入身份：recordreview/syncmeeting/syncstatus/fixmeetingdisplay全部以owner身份寫入，無被拒紀錄（唯一豁免刷新期間syncstatus單次未有動用於本總結）。",
   "structural_conclusion": "結構檢視（2026-12-29 跑馬地9場，累計49場）：今日三甲主力6/9、3+2 7/9（基線60.9%/78.7%），累計三甲主力29/49、3+2 34/49；冷門備選入三甲率累計28/98（28.6%），三甲主力71/147（48.3%）；基本面改善z=-3.812（N=3、修正門檻2.394），係支持現行市場主導方法嘅證據，唔加權、唔改3+2定義；強落飛0匹未可測，尾段落飛16.5勝對預期14.530勝（n=137）只記錄。R8臨場版遲發（margin -90秒）已披露，下一賽日提早預算。深檢視喺200場或20個賽日先做；改方向要達門檻加用戶批准。"
  },
  {
   "date": "2027-01-01",
   "venue": "ST",
   "venue_zh": "沙田",
   "races": [
    {
     "race_no": 1,
     "start_time_hkt": "12:30",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "鄉村樂韻",
         "market_prob": 22.6,
         "market_rank": 1,
         "place_prob": 57.6,
         "fundamental_rank": 1,
         "odds": 3.6,
         "place_odds": 1.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.6%，獨贏3.6）；基本面參考排名第1；近6仗1勝、3次入三甲（2/3/1/8/5/10）；9檔、負135磅、評分40，袁幸堯／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 8,
         "horse_name": "增旺",
         "market_prob": 14.0,
         "market_rank": 2,
         "place_prob": 40.8,
         "fundamental_rank": 6,
         "odds": 5.8,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.0%，獨贏5.8）；基本面參考排名第6；近6仗0勝、1次入三甲（3/9/4/6/11/5）；10檔、負128磅、評分33，艾道拿／賀賢",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 13,
         "horse_name": "不勞而獲",
         "market_prob": 11.8,
         "market_rank": 3,
         "place_prob": 35.4,
         "fundamental_rank": 14,
         "odds": 6.9,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.8%，獨贏6.9）；基本面參考排名第14；近6仗0勝、0次入三甲（5/13/9/8/11/6）；12檔、負115磅、評分19，楊明綸／葉楚航",
         "risk": "基本面參考只排第14，同市場睇法有分歧；12檔偏外，沙田要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "建測精英",
         "market_prob": 10.7,
         "market_rank": 4,
         "place_prob": 32.6,
         "fundamental_rank": 7,
         "odds": 7.6,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.7%，獨贏7.6）；基本面參考排名第7；近6仗0勝、2次入三甲（6/2/11/2/7/10）；7檔、負122磅、評分27，紀仁安／黎昭昇；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率33%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "辣得金",
         "market_prob": 6.3,
         "market_rank": 5,
         "place_prob": 20.2,
         "fundamental_rank": 2,
         "odds": 13,
         "place_odds": 3.9,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.3%，獨贏13）；基本面參考排名第2；近6仗1勝、1次入三甲（4/8/9/5/1/6）；2檔、負131磅、評分36，蔡明紹／巫偉傑；爆冷訊號：基本面參考第2高過市場第5；入三甲概率20%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,948,786、位置池HK$1,690,393，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。 並列提示：[(6, 10, 5)] 市場概率並列（同獨贏賠率），引擎按較細馬號排前，並列跨越3+2邊界，臨場版再確認。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "鄉村樂韻",
         "market_prob": 23.9,
         "market_rank": 1,
         "place_prob": 60.3,
         "fundamental_rank": 1,
         "odds": 3.4,
         "place_odds": 2.0,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.9%，獨贏3.4）；基本面參考排名第1；近6仗1勝、3次入三甲（2/3/1/8/5/10）；9檔、負135磅、評分40，袁幸堯／蔡約翰；落飛標籤輕微受注（參考點初步版10:01至今+1.31個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 8,
         "horse_name": "增旺",
         "market_prob": 15.9,
         "market_rank": 2,
         "place_prob": 45.6,
         "fundamental_rank": 6,
         "odds": 5.1,
         "place_odds": 2.0,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（15.9%，獨贏5.1）；基本面參考排名第6；近6仗0勝、1次入三甲（3/9/4/6/11/5）；10檔、負128磅、評分33，艾道拿／賀賢；落飛標籤中落飛（參考點初步版10:01至今+1.92個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 11,
         "horse_name": "建測精英",
         "market_prob": 11.6,
         "market_rank": 3,
         "place_prob": 35.4,
         "fundamental_rank": 7,
         "odds": 7.0,
         "place_odds": 2.6,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.6%，獨贏7.0）；基本面參考排名第7；近6仗0勝、2次入三甲（6/2/11/2/7/10）；7檔、負122磅、評分27，紀仁安／黎昭昇；落飛標籤輕微受注（參考點初步版10:01至今+0.91個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 13,
         "horse_name": "不勞而獲",
         "market_prob": 10.6,
         "market_rank": 4,
         "place_prob": 32.6,
         "fundamental_rank": 14,
         "odds": 7.7,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.6%，獨贏7.7）；基本面參考排名第14；近6仗0勝、0次入三甲（5/13/9/8/11/6）；12檔、負115磅、評分19，楊明綸／葉楚航；落飛標籤無明顯變化（參考點初步版10:01至今-1.23個百分點）；爆冷訊號：入三甲概率33%唔低",
         "risk": "基本面參考只排第14，同市場睇法有分歧；12檔偏外，沙田要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "辣得金",
         "market_prob": 6.8,
         "market_rank": 5,
         "place_prob": 22.0,
         "fundamental_rank": 2,
         "odds": 12,
         "place_odds": 4.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.8%，獨贏12）；基本面參考排名第2；近6仗1勝、1次入三甲（4/8/9/5/1/6）；2檔、負131磅、評分36，蔡明紹／巫偉傑；落飛標籤無明顯變化（參考點初步版10:01至今+0.52個百分點）；爆冷訊號：基本面參考第2高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至12:22，12:23發出，距開跑6分11秒）：市場頭5名單同初步版相同（三甲主力1號、8號、11號，冷門備選13號、6號）。初步版至今最大升幅係8號增旺（+1.92個百分點）。1號鄉村樂韻獨贏3.4、市場勝率23.9%。獨贏池HK$7,380,856、位置池HK$7,804,341；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第1場顯示「--」，無退出/後備補上/換騎師/負磅/配備更改（12:22核實）。",
       "data_as_of": "2027-01-01T12:22:00+08:00",
       "issued_at": "2027-01-01T12:23:48+08:00"
      }
     ],
     "race_info": "白樺讓賽 1000米 第五班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 10,
      "winner_name": "果然僥倖",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍10號果然僥倖屬名單外（臨場排名第6、基本面參考第4、最終賠率7.5），頭4名：10號果然僥倖（名單外）、8號增旺（三甲主力）、11號建測精英（三甲主力）、9號紅衣財神（名單外）；名單馬名次：1號未入頭4（官方未公佈第5名或以後名次）、8號第2、11號第3、13號未入頭4（官方未公佈第5名或以後名次）、6號未入頭4（官方未公佈第5名或以後名次）。累計50場：三甲主力命中29場（58.0%，基線60.9%）、3+2覆蓋34場（68.0%，基線78.7%）、冷門備選5、落飛留意0、名單外16。冷門備選入三甲率28/100（28.0%），三甲主力入三甲率73/150（48.7%）。基本面與市場配對log loss差總和+13.3569（50場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.690、原始z=-3.690、修正門檻2.394、修正後p=0.0007，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計17.5勝對預期14.957勝（n=142）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 10號果然僥倖；2: 8號增旺；3: 11號建測精英；4: 9號紅衣財神",
      "note": "冠軍10號果然僥倖（名單外、臨場第6、快照獨贏13、最終7.5，獨贏派75.50）勝出；頭4名依次10號果然僥倖（名單外）、8號增旺（三甲主力）、11號建測精英（三甲主力）、9號紅衣財神（名單外）。名單馬名次：1號未入頭4（官方未公佈第5名或以後名次）、8號第2、11號第3、13號未入頭4（官方未公佈第5名或以後名次）、6號未入頭4（官方未公佈第5名或以後名次）。臨場版log loss 2.7718、Brier 1.0004；初步版log loss 2.7712（冠軍初步排第6）；基本面參考log loss 2.4925、冠軍排第4。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回40.50；名單互搭無中連贏；位置Q 8,11派58.50（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[8]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照12:22至最終賠率）：中落飛以上組別[3, 8, 10, 12, 13]實際1勝對快照預期0.427勝（n=5）；冠軍10號尾段由快照13至最終7.5；最終市場log loss 2.2311 對臨場版 2.7718。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第1場「--」，無名單內退出/換騎師觸發更正；臨場版12:23發出（margin 372秒）。雙源核對：bet賽果頁12:39已出正式賽果（無臨時標記）；racing localresults 12:40仍標「預計派彩」、12:41紅字消失轉正式，兩邊頭4名同WIN/PLA/QIN/QPL派彩逐項一致。兩邊頁面只列頭4名，第5至14名官方未公佈（12:42-12:43成頁核查）；最終賠率由bet WP頁（頁面更新12:38）讀取齊14匹。首次B邊讀取出現幻影馬名已全批作廢重讀。",
      "rank_prelim": 6,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.771821,
      "logloss_correction": null,
      "logloss_market": 2.771821,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "鄉村樂韻",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "增旺",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 15.5
        },
        {
         "horse_no": 11,
         "horse_name": "建測精英",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 25.0
        },
        {
         "horse_no": 13,
         "horse_name": "不勞而獲",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "辣得金",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          8,
          11
         ],
         "names": [
          "增旺",
          "建測精英"
         ],
         "div": 58.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 40.5,
        "payout_total": 40.5,
        "net": -59.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 2,
     "start_time_hkt": "13:00",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "丙午傳奇",
         "market_prob": 26.2,
         "market_rank": 1,
         "place_prob": 65.9,
         "fundamental_rank": 1,
         "odds": 3.1,
         "place_odds": 1.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（26.2%，獨贏3.1）；基本面參考排名第1；近2仗1勝、2次入三甲（2/1）；13檔、負135磅、評分60，周俊樂／沈集成",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "騰雲絕影",
         "market_prob": 23.2,
         "market_rank": 2,
         "place_prob": 61.5,
         "fundamental_rank": 2,
         "odds": 3.5,
         "place_odds": 1.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（23.2%，獨贏3.5）；基本面參考排名第2；近3仗0勝、2次入三甲（4/2/3）；4檔、負127磅、評分52，潘頓／賀賢",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "青春無敵",
         "market_prob": 12.9,
         "market_rank": 3,
         "place_prob": 40.5,
         "fundamental_rank": 9,
         "odds": 6.3,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "三甲主力：市場排名第3（12.9%，獨贏6.3）；基本面參考排名第9；近績欄空白（初出/未有往績顯示），基本面資料較少；14檔、負127磅、評分52，梁家俊／羅富全",
         "risk": "基本面參考只排第9，同市場睇法有分歧；14檔偏外，沙田要蝕位；往績資料少，信心受限"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "跨境駿馬",
         "market_prob": 7.4,
         "market_rank": 4,
         "place_prob": 25.0,
         "fundamental_rank": 3,
         "odds": 11,
         "place_odds": 3.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（7.4%，獨贏11）；基本面參考排名第3；近6仗0勝、1次入三甲（9/7/7/8/5/3）；7檔、負126磅、評分51，艾兆禮／蔡約翰；爆冷訊號：基本面參考第3高過市場第4；入三甲概率25%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "共利高",
         "market_prob": 6.2,
         "market_rank": 5,
         "place_prob": 21.4,
         "fundamental_rank": 4,
         "odds": 13,
         "place_odds": 4.2,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（6.2%，獨贏13）；基本面參考排名第4；近績欄空白（初出/未有往績顯示），基本面資料較少；2檔、負127磅、評分52，奧爾民／伍鵬志；爆冷訊號：基本面參考第4高過市場第5；入三甲概率21%",
         "risk": "往績資料少，信心受限"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,602,791、位置池HK$1,201,588，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "丙午傳奇",
         "market_prob": 31.2,
         "market_rank": 1,
         "place_prob": 73.8,
         "fundamental_rank": 1,
         "odds": 2.6,
         "place_odds": 1.3,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（31.2%，獨贏2.6）；基本面參考排名第1；近2仗1勝、2次入三甲（2/1）；13檔、負135磅、評分60，周俊樂／沈集成；落飛標籤中落飛（參考點初步版10:01至今+4.97個百分點）",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 6,
         "horse_name": "騰雲絕影",
         "market_prob": 24.5,
         "market_rank": 2,
         "place_prob": 65.6,
         "fundamental_rank": 2,
         "odds": 3.3,
         "place_odds": 1.5,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（24.5%，獨贏3.3）；基本面參考排名第2；近3仗0勝、2次入三甲（4/2/3）；4檔、負127磅、評分52，潘頓／賀賢；落飛標籤輕微受注（參考點初步版10:01至今+1.35個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "青春無敵",
         "market_prob": 9.8,
         "market_rank": 3,
         "place_prob": 33.5,
         "fundamental_rank": 9,
         "odds": 8.3,
         "place_odds": 2.7,
         "steam_label": "退熱",
         "confidence": "低",
         "reason": "三甲主力：市場排名第3（9.8%，獨贏8.3）；基本面參考排名第9；近績資料有限；14檔、負127磅、評分52，梁家俊／羅富全；落飛標籤退熱（參考點初步版10:01至今-3.13個百分點）",
         "risk": "基本面參考只排第9，同市場睇法有分歧；14檔偏外，沙田要蝕位；參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 10,
         "horse_name": "跨境駿馬",
         "market_prob": 7.4,
         "market_rank": 4,
         "place_prob": 26.1,
         "fundamental_rank": 3,
         "odds": 11,
         "place_odds": 3.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（7.4%，獨贏11）；基本面參考排名第3；近6仗0勝、1次入三甲（9/7/7/8/5/3）；7檔、負126磅、評分51，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點初步版10:01至今-0.02個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率26%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 3,
         "horse_name": "共利高",
         "market_prob": 4.8,
         "market_rank": 5,
         "place_prob": 17.4,
         "fundamental_rank": 4,
         "odds": 17,
         "place_odds": 4.6,
         "steam_label": "無明顯變化",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（4.8%，獨贏17）；基本面參考排名第4；近績資料有限；2檔、負127磅、評分52，奧爾民／伍鵬志；落飛標籤無明顯變化（參考點初步版10:01至今-1.48個百分點）；爆冷訊號：基本面參考第4高過市場第5",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至12:52，12:53發出，距開跑6分43秒）：市場頭5名單同初步版相同（三甲主力1號、6號、8號，冷門備選10號、3號）。初步版至今最大升幅係1號丙午傳奇（+4.97個百分點）。1號丙午傳奇獨贏2.6、市場勝率31.2%。獨贏池HK$7,412,569、位置池HK$6,067,683；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：13號122磅，其餘基線值。更易事項第2場（12:44核實）：13號「美好夢想」將負122磅（01/01 12:40公佈，基線121磅）；無退出/後備補上/換騎師/配備更改，騎師配備更改欄「--」。註：12號千杯敬典位置賠率頁面顯示2.4，同獨贏24倍唔相稱，照錄標未核實，排名以獨贏計不受影響。賠率並列：31.0倍5號、14號（排名9/10）。",
       "data_as_of": "2027-01-01T12:52:00+08:00",
       "issued_at": "2027-01-01T12:53:16+08:00"
      }
     ],
     "race_info": "開源讓賽 1200米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 6,
      "winner_name": "騰雲絕影",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍6號騰雲絕影屬三甲主力（臨場排名第2、基本面參考第2、最終賠率4.6），頭4名：6號騰雲絕影（三甲主力）、1號丙午傳奇（三甲主力）、10號跨境駿馬（冷門備選）、13號美好夢想（名單外）；名單馬名次：1號第2、6號第1、8號未入頭4（官方未公佈第5名或以後名次）、10號第3、3號未入頭4（官方未公佈第5名或以後名次）。累計51場：三甲主力命中30場（58.8%，基線60.9%）、3+2覆蓋35場（68.6%，基線78.7%）、冷門備選5、落飛留意0、名單外16。冷門備選入三甲率29/102（28.4%），三甲主力入三甲率75/153（49.0%）。基本面與市場配對log loss差總和+14.1426（51場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.868、原始z=-3.868、修正門檻2.394、修正後p=0.0003，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計17.5勝對預期15.414勝（n=145）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 6號騰雲絕影；2: 1號丙午傳奇；3: 10號跨境駿馬；4: 13號美好夢想",
      "note": "冠軍6號騰雲絕影（三甲主力、臨場第2、快照獨贏3.3、最終4.6，獨贏派46.50）勝出；頭4名依次6號騰雲絕影（三甲主力）、1號丙午傳奇（三甲主力）、10號跨境駿馬（冷門備選）、13號美好夢想（名單外）。名單馬名次：1號第2、6號第1、8號未入頭4（官方未公佈第5名或以後名次）、10號第3、3號未入頭4（官方未公佈第5名或以後名次）。臨場版log loss 1.4047、Brier 0.6901；初步版log loss 1.4613（冠軍初步排第2）；基本面參考log loss 2.1903、冠軍排第2。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回46.50、位置回70.50；名單互搭中連贏1,6派46.50；位置Q 1,6派21.50、6,10派92.50、1,10派90.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[1]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照12:52至最終賠率）：中落飛以上組別[1, 3, 8]實際0勝對快照預期0.457勝（n=3）；冠軍6號尾段由快照3.3至最終4.6；最終市場log loss 1.7277 對臨場版 1.4047。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第2場只有13號負磅121→122磅，無名單內退出/換騎師觸發更正；臨場版12:53發出（margin 404秒）。雙源核對：racing localresults 13:08-13:10曾標「預計派彩」，13:11轉正式、13:13再讀確認；bet賽果頁13:13無臨時標記；兩邊頭4名同WIN/PLA/QIN/QPL派彩逐項一致。最終賠率由bet WP頁（頁面更新13:10）讀取齊14匹。",
      "rank_prelim": 2,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.404654,
      "logloss_correction": null,
      "logloss_market": 1.404654,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "丙午傳奇",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 12.0
        },
        {
         "horse_no": 6,
         "horse_name": "騰雲絕影",
         "rank": 2,
         "pos": 1,
         "win_div": 46.5,
         "pla_div": 15.0
        },
        {
         "horse_no": 8,
         "horse_name": "青春無敵",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 10,
         "horse_name": "跨境駿馬",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 43.5
        },
        {
         "horse_no": 3,
         "horse_name": "共利高",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          1,
          6
         ],
         "names": [
          "丙午傳奇",
          "騰雲絕影"
         ],
         "div": 46.5
        },
        {
         "type": "QPL",
         "horses": [
          1,
          6
         ],
         "names": [
          "丙午傳奇",
          "騰雲絕影"
         ],
         "div": 21.5
        },
        {
         "type": "QPL",
         "horses": [
          6,
          10
         ],
         "names": [
          "騰雲絕影",
          "跨境駿馬"
         ],
         "div": 92.5
        },
        {
         "type": "QPL",
         "horses": [
          1,
          10
         ],
         "names": [
          "丙午傳奇",
          "跨境駿馬"
         ],
         "div": 90.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 46.5,
        "payout_pla": 70.5,
        "payout_total": 117.0,
        "net": 17.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 3,
     "start_time_hkt": "13:30",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "包裝戰仕",
         "market_prob": 63.5,
         "market_rank": 1,
         "place_prob": 96.8,
         "fundamental_rank": 1,
         "odds": 1.3,
         "place_odds": 1.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（63.5%，獨贏1.3）；基本面參考排名第1；近6仗4勝、5次入三甲（1/1/1/1/2/5）；2檔、負135磅、評分98，潘頓／沈集成",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "超輕鬆",
         "market_prob": 8.5,
         "market_rank": 2,
         "place_prob": 45.3,
         "fundamental_rank": 4,
         "odds": 9.7,
         "place_odds": 1.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（8.5%，獨贏9.7）；基本面參考排名第4；近6仗3勝、4次入三甲（9/1/6/1/1/2）；5檔、負131磅、評分94，周俊樂／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "千帆駒",
         "market_prob": 6.9,
         "market_rank": 3,
         "place_prob": 38.0,
         "fundamental_rank": 7,
         "odds": 12,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（6.9%，獨贏12）；基本面參考排名第7；近6仗0勝、2次入三甲（4/3/5/6/8/3）；6檔、負117磅、評分80，巴度／蘇偉賢",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "櫻花酒杯",
         "market_prob": 6.4,
         "market_rank": 4,
         "place_prob": 35.5,
         "fundamental_rank": 3,
         "odds": 13,
         "place_odds": 2.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（6.4%，獨贏13）；基本面參考排名第3；近6仗4勝、4次入三甲（11/1/1/1/4/1）；7檔、負124磅、評分87，何澤堯／呂健威；爆冷訊號：基本面參考第3高過市場第4；入三甲概率35%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 4,
         "horse_name": "風再起時",
         "market_prob": 5.5,
         "market_rank": 5,
         "place_prob": 31.3,
         "fundamental_rank": 6,
         "odds": 15,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（5.5%，獨贏15）；基本面參考排名第6；近6仗0勝、1次入三甲（8/2/9/4/9/6）；1檔、負128磅、評分91，梁家俊／巫偉傑；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率31%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$822,959、位置池HK$386,792，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "包裝戰仕",
         "market_prob": 68.2,
         "market_rank": 1,
         "place_prob": 98.0,
         "fundamental_rank": 1,
         "odds": 1.2,
         "place_odds": 1.1,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（68.2%，獨贏1.2）；基本面參考排名第1；近6仗4勝、5次入三甲（1/1/1/1/2/5）；2檔、負135磅、評分98，潘頓／沈集成；落飛標籤輕微受注（參考點初步版10:01至今+4.70個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "超輕鬆",
         "market_prob": 7.4,
         "market_rank": 2,
         "place_prob": 45.4,
         "fundamental_rank": 4,
         "odds": 11,
         "place_odds": 1.9,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（7.4%，獨贏11）；基本面參考排名第4；近6仗3勝、4次入三甲（9/1/6/1/1/2）；5檔、負131磅、評分94，周俊樂／姚本輝；落飛標籤無明顯變化（參考點初步版10:01至今-1.07個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 7,
         "horse_name": "千帆駒",
         "market_prob": 6.8,
         "market_rank": 3,
         "place_prob": 42.3,
         "fundamental_rank": 7,
         "odds": 12,
         "place_odds": 1.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（6.8%，獨贏12）；基本面參考排名第7；近6仗0勝、2次入三甲（4/3/5/6/8/3）；6檔、負117磅、評分80，巴度／蘇偉賢；落飛標籤無明顯變化（參考點初步版10:01至今-0.06個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "櫻花酒杯",
         "market_prob": 5.8,
         "market_rank": 4,
         "place_prob": 37.2,
         "fundamental_rank": 3,
         "odds": 14,
         "place_odds": 2.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（5.8%，獨贏14）；基本面參考排名第3；近6仗4勝、4次入三甲（11/1/1/1/4/1）；7檔、負124磅、評分87，何澤堯／呂健威；落飛標籤無明顯變化（參考點初步版10:01至今-0.51個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率37%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 4,
         "horse_name": "風再起時",
         "market_prob": 4.3,
         "market_rank": 5,
         "place_prob": 28.4,
         "fundamental_rank": 6,
         "odds": 19,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（4.3%，獨贏19）；基本面參考排名第6；近6仗0勝、1次入三甲（8/2/9/4/9/6）；1檔、負128磅、評分91，梁家俊／巫偉傑；落飛標籤無明顯變化（參考點初步版10:01至今-1.20個百分點）；爆冷訊號：入三甲概率28%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至13:22，13:23發出，距開跑6分26秒）：市場頭5名單同初步版相同（三甲主力1號、3號、7號，冷門備選5號、4號）。初步版至今最大升幅係1號包裝戰仕（+4.70個百分點）。1號包裝戰仕獨贏1.2、市場勝率68.2%。獨贏池HK$5,072,044、位置池HK$3,671,451；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名7/7同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第3場「--」（13:15-13:22核實）：無退出/後備補上/換騎師/負磅更改/配備更改。註：7號千帆駒位置賠率頁面顯示1.0，同獨贏12倍唔相稱，照錄標未核實，排名以獨贏計不受影響。賠率並列：19.0倍4號、6號（排名5/6，跨3+2邊界）。",
       "data_as_of": "2027-01-01T13:22:00+08:00",
       "issued_at": "2027-01-01T13:23:33+08:00"
      }
     ],
     "race_info": "水泉澳讓賽 1600米 第二班",
     "runners_count": 7,
     "review": {
      "winner_horse_no": 5,
      "winner_name": "櫻花酒杯",
      "winner_group": "longshot2",
      "winner_group_label": "冷門備選",
      "structural": "冠軍5號櫻花酒杯屬冷門備選（臨場排名第4、基本面參考第3、最終賠率11.0），頭4名：5號櫻花酒杯（冷門備選）、7號千帆駒（三甲主力）、3號超輕鬆（三甲主力）、1號包裝戰仕（三甲主力）；名單馬名次：1號第4、3號第3、7號第2、5號第1、4號未入頭4（官方未公佈第5名或以後名次）。累計52場：三甲主力命中30場（57.7%，基線60.9%）、3+2覆蓋36場（69.2%，基線78.7%）、冷門備選6、落飛留意0、名單外16。冷門備選入三甲率30/104（28.8%），三甲主力入三甲率77/156（49.4%）。基本面與市場配對log loss差總和+13.2524（52場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.454、原始z=-3.454、修正門檻2.394、修正後p=0.0017，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計17.5勝對預期15.525勝（n=147）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 5號櫻花酒杯；2: 7號千帆駒；3: 3號超輕鬆；4: 1號包裝戰仕",
      "note": "冠軍5號櫻花酒杯（冷門備選、臨場第4、快照獨贏14、最終11.0，獨贏派112.50）勝出；頭4名依次5號櫻花酒杯（冷門備選）、7號千帆駒（三甲主力）、3號超輕鬆（三甲主力）、1號包裝戰仕（三甲主力）。名單馬名次：1號第4、3號第3、7號第2、5號第1、4號未入頭4（官方未公佈第5名或以後名次）。臨場版log loss 2.8390、Brier 1.3669；初步版log loss 2.7561（冠軍初步排第4）；基本面參考log loss 1.9488、冠軍排第3。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回112.50、位置回53.50；名單互搭中連贏5,7派207.00；位置Q 5,7派42.50、3,5派85.50、3,7派42.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上0匹；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照13:22至最終賠率）：中落飛以上組別[4, 7]實際0勝對快照預期0.111勝（n=2）；冠軍5號尾段由快照14至最終11.0；最終市場log loss 2.6132 對臨場版 2.8390。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第3場同第4場13:41讀取均為「--」，無名單內退出/換騎師觸發更正；臨場版13:23:33發出（margin約387秒）。雙源核對：13:37/13:39 racing頁曾標「預計派彩」，13:41兩邊重讀均無臨時標記，頭4名同WIN/PLA/QIN/QPL派彩逐項一致。最終賠率由bet WP頁（頁面更新13:39）讀取齊7匹。",
      "rank_prelim": 4,
      "rank_live": 4,
      "rank_correction": null,
      "rank_market": 4,
      "logloss_live": 2.838985,
      "logloss_correction": null,
      "logloss_market": 2.838985,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "包裝戰仕",
         "rank": 1,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "超輕鬆",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 19.0
        },
        {
         "horse_no": 7,
         "horse_name": "千帆駒",
         "rank": 3,
         "pos": 2,
         "win_div": null,
         "pla_div": 15.0
        },
        {
         "horse_no": 5,
         "horse_name": "櫻花酒杯",
         "rank": 4,
         "pos": 1,
         "win_div": 112.5,
         "pla_div": 19.5
        },
        {
         "horse_no": 4,
         "horse_name": "風再起時",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          5,
          7
         ],
         "names": [
          "櫻花酒杯",
          "千帆駒"
         ],
         "div": 207.0
        },
        {
         "type": "QPL",
         "horses": [
          5,
          7
         ],
         "names": [
          "櫻花酒杯",
          "千帆駒"
         ],
         "div": 42.5
        },
        {
         "type": "QPL",
         "horses": [
          3,
          5
         ],
         "names": [
          "超輕鬆",
          "櫻花酒杯"
         ],
         "div": 85.5
        },
        {
         "type": "QPL",
         "horses": [
          3,
          7
         ],
         "names": [
          "超輕鬆",
          "千帆駒"
         ],
         "div": 42.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 112.5,
        "payout_pla": 53.5,
        "payout_total": 166.0,
        "net": 66.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 4,
     "start_time_hkt": "14:00",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "喜豐年",
         "market_prob": 19.4,
         "market_rank": 1,
         "place_prob": 51.2,
         "fundamental_rank": 7,
         "odds": 4.2,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.4%，獨贏4.2）；基本面參考排名第7；近6仗0勝、0次入三甲（5/6/4/6/6/8）；12檔、負127磅、評分52，潘頓／甘敏斯",
         "risk": "基本面參考只排第7，同市場睇法有分歧；12檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 10,
         "horse_name": "捷足奔馳",
         "market_prob": 12.4,
         "market_rank": 2,
         "place_prob": 36.1,
         "fundamental_rank": 2,
         "odds": 6.6,
         "place_odds": 2.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（12.4%，獨贏6.6）；基本面參考排名第2；近6仗2勝、4次入三甲（10/2/1/1/2/7）；14檔、負122磅、評分47，田泰安／姚本輝",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "夢照發",
         "market_prob": 10.3,
         "market_rank": 3,
         "place_prob": 31.0,
         "fundamental_rank": 9,
         "odds": 7.9,
         "place_odds": 2.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.3%，獨贏7.9）；基本面參考排名第9；近6仗0勝、1次入三甲（2/12/9/11/12/9）；4檔、負120磅、評分45，巴度／黎昭昇",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 3,
         "horse_name": "澄心知遇",
         "market_prob": 10.2,
         "market_rank": 4,
         "place_prob": 30.7,
         "fundamental_rank": 1,
         "odds": 8.0,
         "place_odds": 4.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.2%，獨贏8.0）；基本面參考排名第1；近6仗1勝、2次入三甲（10/1/5/2/7/13）；8檔、負131磅、評分56，艾兆禮／蔡約翰；爆冷訊號：基本面參考第1高過市場第4；入三甲概率31%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "晉步贏",
         "market_prob": 8.3,
         "market_rank": 5,
         "place_prob": 25.6,
         "fundamental_rank": 8,
         "odds": 9.8,
         "place_odds": 3.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.3%，獨贏9.8）；基本面參考排名第8；近6仗0勝、1次入三甲（3/4/6/7/8/6）；6檔、負120磅、評分45，袁幸堯／伍鵬志；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率26%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$1,110,959、位置池HK$822,386，彩池已過百萬；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 4,
         "horse_name": "喜豐年",
         "market_prob": 22.5,
         "market_rank": 1,
         "place_prob": 57.1,
         "fundamental_rank": 7,
         "odds": 3.6,
         "place_odds": 2.2,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.5%，獨贏3.6）；基本面參考排名第7；近6仗0勝、0次入三甲（5/6/4/6/6/8）；12檔、負127磅、評分52，潘頓／甘敏斯；落飛標籤中落飛（參考點初步版10:01至今+3.09個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧；12檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 10,
         "horse_name": "捷足奔馳",
         "market_prob": 11.6,
         "market_rank": 2,
         "place_prob": 34.6,
         "fundamental_rank": 2,
         "odds": 7.0,
         "place_odds": 2.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（11.6%，獨贏7.0）；基本面參考排名第2；近6仗2勝、4次入三甲（10/2/1/1/2/7）；14檔、負122磅、評分47，田泰安／姚本輝；落飛標籤無明顯變化（參考點初步版10:01至今-0.78個百分點）",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "澄心知遇",
         "market_prob": 9.9,
         "market_rank": 3,
         "place_prob": 30.2,
         "fundamental_rank": 1,
         "odds": 8.2,
         "place_odds": 3.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.9%，獨贏8.2）；基本面參考排名第1；近6仗1勝、2次入三甲（10/1/5/2/7/13）；8檔、負131磅、評分56，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點初步版10:01至今-0.31個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 12,
         "horse_name": "夢照發",
         "market_prob": 9.9,
         "market_rank": 4,
         "place_prob": 30.2,
         "fundamental_rank": 9,
         "odds": 8.2,
         "place_odds": 3.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.9%，獨贏8.2）；基本面參考排名第9；近6仗0勝、1次入三甲（2/12/9/11/12/9）；4檔、負120磅、評分45，巴度／黎昭昇；落飛標籤無明顯變化（參考點初步版10:01至今-0.44個百分點）；爆冷訊號：入三甲概率30%唔低",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "晉步贏",
         "market_prob": 8.5,
         "market_rank": 5,
         "place_prob": 26.5,
         "fundamental_rank": 8,
         "odds": 9.5,
         "place_odds": 3.5,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.5%，獨贏9.5）；基本面參考排名第8；近6仗0勝、1次入三甲（3/4/6/7/8/6）；6檔、負120磅、評分45，袁幸堯／伍鵬志；落飛標籤無明顯變化（參考點初步版10:01至今+0.21個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至13:51，13:52發出，距開跑7分13秒）：市場頭5名單同初步版相同（三甲主力4號、10號、3號，冷門備選12號、11號）。初步版至今最大升幅係4號喜豐年（+3.09個百分點）。4號喜豐年獨贏3.6、市場勝率22.5%。獨贏池HK$7,229,957、位置池HK$7,671,811；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：9號122磅，其餘基線值。更易事項第4場（13:41公佈，13:52核實）：「9號馬浪漫老撾將負122磅」——與基線/初步版同為122磅，實際負磅無變；無退出/後備補上/換騎師/配備更改。註：9號、13號位置賠率頁面顯示1.9（獨贏同為12倍），照錄標未核實，排名以獨贏計不受影響。賠率並列：20.0倍2號、14號（排名10/11）；8.2倍3號、12號（排名3/4，跨3+2邊界）；12.0倍9號、13號（排名7/8）。",
       "data_as_of": "2027-01-01T13:51:00+08:00",
       "issued_at": "2027-01-01T13:52:46+08:00"
      }
     ],
     "race_info": "種植讓賽 2000米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 13,
      "winner_name": "滿洛城",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍13號滿洛城屬名單外（臨場排名第8、基本面參考第10、最終賠率8.1），頭4名：13號滿洛城（名單外）、1號傲聖（名單外）、4號喜豐年（三甲主力）、14號智多多寶（名單外）；名單馬名次：4號第3、10號第10、3號第13、12號第6、11號第7。累計53場：三甲主力命中30場（56.6%，基線60.9%）、3+2覆蓋36場（67.9%，基線78.7%）、冷門備選6、落飛留意0、名單外17。冷門備選入三甲率30/106（28.3%），三甲主力入三甲率78/159（49.1%）。基本面與市場配對log loss差總和+13.6288（53場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.551、原始z=-3.551、修正門檻2.394、修正後p=0.0012，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計18.5勝對預期15.701勝（n=150）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 13號滿洛城；2: 1號傲聖；3: 4號喜豐年；4: 14號智多多寶；5: 5號本領多好；6: 12號夢照發；7: 11號晉步贏；8: 9號浪漫老撾；9: 7號風起雲湧；10: 10號捷足奔馳；11: 2號雙贏；12: 8號日出沙頭；13: 3號澄心知遇；14: 6號奪寶奇兵",
      "note": "冠軍13號滿洛城（名單外、臨場第8、快照獨贏12、最終8.1，獨贏派81.00）勝出；頭4名依次13號滿洛城（名單外）、1號傲聖（名單外）、4號喜豐年（三甲主力）、14號智多多寶（名單外）。名單馬名次：4號第3、10號第10、3號第13、12號第6、11號第7。臨場版log loss 2.6955、Brier 0.9772；初步版log loss 2.5070（冠軍初步排第6）；基本面參考log loss 3.0720、冠軍排第10。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回16.00；名單互搭無中連贏；位置Q無名單互搭命中（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[4]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照13:51至最終賠率）：中落飛以上組別[9, 13, 14]實際1勝對快照預期0.176勝（n=3）；冠軍13號尾段由快照12至最終8.1；最終市場log loss 2.2966 對臨場版 2.6955。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第4場13:41公佈9號浪漫老撾將負122磅（與基線相同，實際無變），無名單內退出/換騎師觸發更正；臨場版13:52:46發出（margin 433秒）。賽後研訊：14:04-14:13兩源均顯示暫定/預計派彩+研訊保留彩票（暫定派彩WIN 81.00、PLA 26.00/48.50/17.50、QIN 679.00、QPL 214.00/66.50/119.50，未入ledger），雙源閘門擋住覆盤；14:31-14:35重讀兩源均無暫定/研訊字眼，頭4名13/1/4/14同WIN/PLA/QIN/QPL正式派彩逐項一致（正式派彩與暫定不同），閘門通過先覆盤。最終賠率由racing localresults頁逐匹讀取齊14匹。",
      "rank_prelim": 6,
      "rank_live": 8,
      "rank_correction": null,
      "rank_market": 8,
      "logloss_live": 2.695524,
      "logloss_correction": null,
      "logloss_market": 2.695524,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 4,
         "horse_name": "喜豐年",
         "rank": 1,
         "pos": 3,
         "win_div": null,
         "pla_div": 16.0
        },
        {
         "horse_no": 10,
         "horse_name": "捷足奔馳",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "澄心知遇",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "夢照發",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "晉步贏",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 16.0,
        "payout_total": 16.0,
        "net": -84.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 5,
     "start_time_hkt": "14:35",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 14,
         "horse_name": "佳佳友",
         "market_prob": 18.1,
         "market_rank": 1,
         "place_prob": 49.1,
         "fundamental_rank": 6,
         "odds": 4.5,
         "place_odds": 1.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（18.1%，獨贏4.5）；基本面參考排名第6；近6仗0勝、2次入三甲（2/2/9/11/6/8）；4檔、負117磅、評分41，紀仁安／韋達",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "極速神影",
         "market_prob": 14.3,
         "market_rank": 2,
         "place_prob": 41.0,
         "fundamental_rank": 1,
         "odds": 5.7,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（14.3%，獨贏5.7）；基本面參考排名第1；近5仗1勝、2次入三甲（4/4/1/4/3）；13檔、負134磅、評分58，袁幸堯／姚本輝",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 6,
         "horse_name": "嫡愛心動",
         "market_prob": 12.4,
         "market_rank": 3,
         "place_prob": 36.4,
         "fundamental_rank": 4,
         "odds": 6.6,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "三甲主力：市場排名第3（12.4%，獨贏6.6）；基本面參考排名第4；近績欄空白（初出/未有往績顯示），基本面資料較少；12檔、負128磅、評分52，艾兆禮／蔡約翰",
         "risk": "12檔偏外，沙田要蝕位；往績資料少，信心受限"
        },
        {
         "rank": 4,
         "horse_no": 7,
         "horse_name": "賽馬狂熱",
         "market_prob": 11.0,
         "market_rank": 4,
         "place_prob": 33.0,
         "fundamental_rank": 5,
         "odds": 7.4,
         "place_odds": 3.0,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第4（11.0%，獨贏7.4）；基本面參考排名第5；近績欄空白（初出/未有往績顯示），基本面資料較少；9檔、負128磅、評分52，黃智弘／沈集成；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率33%",
         "risk": "往績資料少，信心受限"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "威武星耀",
         "market_prob": 10.1,
         "market_rank": 5,
         "place_prob": 30.6,
         "fundamental_rank": 7,
         "odds": 8.1,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（10.1%，獨贏8.1）；基本面參考排名第7；近績欄空白（初出/未有往績顯示），基本面資料較少；10檔、負128磅、評分52，艾道拿／甘敏斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率31%",
         "risk": "往績資料少，信心受限"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$756,937、位置池HK$576,728，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 2,
         "horse_name": "極速神影",
         "market_prob": 17.3,
         "market_rank": 1,
         "place_prob": 47.7,
         "fundamental_rank": 1,
         "odds": 4.7,
         "place_odds": 1.8,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（17.3%，獨贏4.7）；基本面參考排名第1；近5仗1勝、2次入三甲（4/4/1/4/3）；13檔、負134磅、評分58，袁幸堯／姚本輝；落飛標籤中落飛（參考點初步版10:01至今+2.99個百分點）",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 5,
         "horse_name": "威武星耀",
         "market_prob": 16.6,
         "market_rank": 2,
         "place_prob": 46.3,
         "fundamental_rank": 7,
         "odds": 4.9,
         "place_odds": 2.5,
         "steam_label": "中落飛",
         "confidence": "低",
         "reason": "三甲主力：市場排名第2（16.6%，獨贏4.9）；基本面參考排名第7；近績資料有限；10檔、負128磅、評分52，艾道拿／甘敏斯；落飛標籤中落飛（參考點初步版10:01至今+6.52個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 14,
         "horse_name": "佳佳友",
         "market_prob": 13.1,
         "market_rank": 3,
         "place_prob": 38.4,
         "fundamental_rank": 6,
         "odds": 6.2,
         "place_odds": 2.5,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.1%，獨贏6.2）；基本面參考排名第6；近6仗0勝、2次入三甲（2/2/9/11/6/8）；4檔、負118磅、評分41，紀仁安／韋達；落飛標籤退熱（參考點初步版10:01至今-5.01個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "嫡愛心動",
         "market_prob": 12.7,
         "market_rank": 4,
         "place_prob": 37.5,
         "fundamental_rank": 4,
         "odds": 6.4,
         "place_odds": 2.7,
         "steam_label": "無明顯變化",
         "confidence": "低",
         "reason": "冷門備選：市場排名第4（12.7%，獨贏6.4）；基本面參考排名第4；近績資料有限；12檔、負128磅、評分52，艾兆禮／蔡約翰；落飛標籤無明顯變化（參考點初步版10:01至今+0.35個百分點）；爆冷訊號：入三甲概率37%唔低",
         "risk": "12檔偏外，沙田要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 12,
         "horse_name": "金創福威",
         "market_prob": 8.7,
         "market_rank": 5,
         "place_prob": 27.2,
         "fundamental_rank": 11,
         "odds": 9.3,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.7%，獨贏9.3）；基本面參考排名第11；近6仗0勝、1次入三甲（2/5/12/13/5/7）；7檔、負118磅、評分42，楊明綸／黎昭昇；落飛標籤無明顯變化（參考點初步版10:01至今+0.33個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "基本面參考只排第11，同市場睇法有分歧"
        }
       ],
       "summary": "臨場版（資料截至14:29，14:30發出，距開跑4分37秒）：市場頭5同初步版有變（初步版[2, 5, 6, 7, 14]→臨場[2, 5, 6, 12, 14]）（三甲主力2號、5號、14號，冷門備選6號、12號）。初步版至今最大升幅係5號威武星耀（+6.52個百分點）。2號極速神影獨贏4.7、市場勝率17.3%。獨贏池HK$7,940,463、位置池HK$8,332,540；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：14號118磅，其餘基線值。更易事項第5場（14:12公佈，14:29核實）：「14號馬佳佳友將負118磅」（基線117磅，負磅+1）；無退出/後備補上/換騎師/配備更改。開跑時間更正：賠率頁列明第5場14:35開跑（初步版/ledger原記14:30），已按官方頁更正，餘下場次時間待逐場核實。賠率並列：25.0倍11號、13號（排名9/10）。",
       "data_as_of": "2027-01-01T14:29:00+08:00",
       "issued_at": "2027-01-01T14:30:22+08:00"
      }
     ],
     "race_info": "花圃讓賽 1000米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 5,
      "winner_name": "威武星耀",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍5號威武星耀屬三甲主力（臨場排名第2、基本面參考第7、最終賠率3.1），頭4名：5號威武星耀（三甲主力）、13號幸運大夫（名單外）、6號嫡愛心動（冷門備選）、14號佳佳友（三甲主力）；名單馬名次：2號第10、5號第1、14號第4、6號第3、12號第8。累計54場：三甲主力命中31場（57.4%，基線60.9%）、3+2覆蓋37場（68.5%，基線78.7%）、冷門備選6、落飛留意0、名單外17。冷門備選入三甲率31/108（28.7%），三甲主力入三甲率79/162（48.8%）。基本面與市場配對log loss差總和+14.5111（54場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.732、原始z=-3.732、修正門檻2.394、修正後p=0.0006，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計19.5勝對預期15.973勝（n=153）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 5號威武星耀；2: 13號幸運大夫；3: 6號嫡愛心動；4: 14號佳佳友；5: 11號經典多寶；6: 7號賽馬狂熱；7: 8號日出東方；8: 12號金創福威；9: 1號金聖；10: 2號極速神影；11: 3號一舖掂晒；12: 10號盛世英雄；13: 4號萬勝君子；14: 9號精益飛駒",
      "note": "冠軍5號威武星耀（三甲主力、臨場第2、快照獨贏4.9、最終3.1，獨贏派31.50）勝出；頭4名依次5號威武星耀（三甲主力）、13號幸運大夫（名單外）、6號嫡愛心動（冷門備選）、14號佳佳友（三甲主力）。名單馬名次：2號第10、5號第1、14號第4、6號第3、12號第8。臨場版log loss 1.7966、Brier 0.7814；初步版log loss 2.2961（冠軍初步排第5）；基本面參考log loss 2.6789、冠軍排第7。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回31.50、位置回40.00；名單互搭無中連贏；位置Q 5,6派51.50（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[2, 5]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照14:29至最終賠率）：中落飛以上組別[5, 7, 13]實際1勝對快照預期0.272勝（n=3）；冠軍5號尾段由快照4.9至最終3.1；最終市場log loss 1.3376 對臨場版 1.7966。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第5場14:12公佈14號佳佳友將負118磅（基線117磅），無名單內退出/換騎師觸發更正；臨場版14:30:22發出（margin 277秒）。賽後14:44-14:45 racing頁仍顯示預計派彩、bet頁未公佈，雙源閘門擋住覆盤（暫定數字未入ledger）；14:58重讀兩源均無預計/暫定/研訊字眼，頭4名5/13/6/14同WIN/PLA/QIN/QPL派彩逐項一致，閘門通過先覆盤。最終賠率由racing localresults頁逐匹讀取齊14匹。",
      "rank_prelim": 5,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.796593,
      "logloss_correction": null,
      "logloss_market": 1.796593,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 2,
         "horse_name": "極速神影",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "威武星耀",
         "rank": 2,
         "pos": 1,
         "win_div": 31.5,
         "pla_div": 14.5
        },
        {
         "horse_no": 14,
         "horse_name": "佳佳友",
         "rank": 3,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "嫡愛心動",
         "rank": 4,
         "pos": 3,
         "win_div": null,
         "pla_div": 25.5
        },
        {
         "horse_no": 12,
         "horse_name": "金創福威",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          5,
          6
         ],
         "names": [
          "威武星耀",
          "嫡愛心動"
         ],
         "div": 51.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 31.5,
        "payout_pla": 40.0,
        "payout_total": 71.5,
        "net": -28.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 6,
     "start_time_hkt": "15:05",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 13,
         "horse_name": "你知我寶",
         "market_prob": 25.5,
         "market_rank": 1,
         "place_prob": 64.0,
         "fundamental_rank": 2,
         "odds": 3.2,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.5%，獨贏3.2）；基本面參考排名第2；近6仗0勝、4次入三甲（3/2/3/6/8/3）；10檔、負121磅、評分46，紀仁安／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "絲王之王",
         "market_prob": 20.4,
         "market_rank": 2,
         "place_prob": 55.8,
         "fundamental_rank": 7,
         "odds": 4.0,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（20.4%，獨贏4.0）；基本面參考排名第7；近4仗0勝、0次入三甲（4/9/7/4）；1檔、負135磅、評分60，艾兆禮／蔡約翰",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "量子力奇",
         "market_prob": 10.2,
         "market_rank": 3,
         "place_prob": 32.6,
         "fundamental_rank": 3,
         "odds": 8.0,
         "place_odds": 3.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.2%，獨贏8.0）；基本面參考排名第3；近6仗0勝、1次入三甲（2/6/6/8/6/9）；13檔、負134磅、評分59，潘頓／廖康銘",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "潮州高球",
         "market_prob": 9.4,
         "market_rank": 4,
         "place_prob": 30.3,
         "fundamental_rank": 5,
         "odds": 8.7,
         "place_odds": 2.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.4%，獨贏8.7）；基本面參考排名第5；近5仗1勝、1次入三甲（4/6/1/11/12）；11檔、負129磅、評分54，班德禮／羅富全；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率30%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "不同世界",
         "market_prob": 8.6,
         "market_rank": 5,
         "place_prob": 28.0,
         "fundamental_rank": 9,
         "odds": 9.5,
         "place_odds": 3.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.6%，獨贏9.5）；基本面參考排名第9；近5仗0勝、0次入三甲（-/10/6/6/10/9）；6檔、負129磅、評分54，何澤堯／葉楚航；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率28%",
         "risk": "基本面參考只排第9，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$682,966、位置池HK$428,486，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 13,
         "horse_name": "你知我寶",
         "market_prob": 25.5,
         "market_rank": 1,
         "place_prob": 64.9,
         "fundamental_rank": 2,
         "odds": 3.2,
         "place_odds": 1.8,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（25.5%，獨贏3.2）；基本面參考排名第2；近6仗0勝、4次入三甲（3/2/3/6/8/3）；10檔、負121磅、評分46，紀仁安／姚本輝；落飛標籤無明顯變化（參考點初步版10:01至今-0.05個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "絲王之王",
         "market_prob": 21.5,
         "market_rank": 2,
         "place_prob": 58.6,
         "fundamental_rank": 7,
         "odds": 3.8,
         "place_odds": 1.7,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（21.5%，獨贏3.8）；基本面參考排名第7；近4仗0勝、0次入三甲（4/9/7/4）；1檔、負135磅、評分60，艾兆禮／蔡約翰；落飛標籤輕微受注（參考點初步版10:01至今+1.03個百分點）",
         "risk": "基本面參考只排第7，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "量子力奇",
         "market_prob": 13.6,
         "market_rank": 3,
         "place_prob": 42.1,
         "fundamental_rank": 3,
         "odds": 6.0,
         "place_odds": 2.5,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.6%，獨贏6.0）；基本面參考排名第3；近6仗0勝、1次入三甲（2/6/6/8/6/9）；13檔、負134磅、評分59，潘頓／廖康銘；落飛標籤中落飛（參考點初步版10:01至今+3.38個百分點）",
         "risk": "13檔偏外，沙田要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "潮州高球",
         "market_prob": 11.3,
         "market_rank": 4,
         "place_prob": 36.2,
         "fundamental_rank": 5,
         "odds": 7.2,
         "place_odds": 2.4,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（11.3%，獨贏7.2）；基本面參考排名第5；近5仗1勝、1次入三甲（4/6/1/11/12）；11檔、負129磅、評分54，班德禮／羅富全；落飛標籤中落飛（參考點初步版10:01至今+1.93個百分點）；爆冷訊號：入三甲概率36%唔低；落飛標籤中落飛",
         "risk": "11檔偏外，沙田要蝕位"
        },
        {
         "rank": 5,
         "horse_no": 4,
         "horse_name": "隨緣得勝",
         "market_prob": 6.8,
         "market_rank": 5,
         "place_prob": 23.1,
         "fundamental_rank": 1,
         "odds": 12,
         "place_odds": 3.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.8%，獨贏12）；基本面參考排名第1；近6仗1勝、3次入三甲（10/6/3/1/5/2）；3檔、負131磅、評分56，周俊樂／游達榮；落飛標籤中落飛（參考點初步版10:01至今+1.99個百分點）；爆冷訊號：基本面參考第1高過市場第5；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至14:57，14:58發出，距開跑6分11秒）：市場頭5同初步版有變（初步版[2, 3, 5, 6, 13]→臨場[2, 3, 4, 6, 13]）（三甲主力13號、2號、3號，冷門備選6號、4號）。初步版至今最大升幅係3號量子力奇（+3.38個百分點）。13號你知我寶獨贏3.2、市場勝率25.5%。獨贏池HK$8,212,925、位置池HK$7,403,189；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：12號122磅，其餘基線值。更易事項第6場（14:46公佈，14:52-14:53核實）：「12號馬金鑽精靈將負122磅」（基線121磅，負磅+1；WP頁仍顯示121，以更易事項為準）；無退出/後備補上/換騎師/配備更改。",
       "data_as_of": "2027-01-01T14:57:00+08:00",
       "issued_at": "2027-01-01T14:58:48+08:00"
      }
     ],
     "race_info": "花園讓賽 1600米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 7,
      "winner_name": "友贏威馳",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍7號友贏威馳屬名單外（臨場排名第10、基本面參考第8、最終賠率50.0），頭4名：7號友贏威馳（名單外）、13號你知我寶（三甲主力）、2號絲王之王（三甲主力）、3號量子力奇（三甲主力）；名單馬名次：13號第2、2號第3、3號第4、6號第11、4號第8。累計55場：三甲主力命中31場（56.4%，基線60.9%）、3+2覆蓋37場（67.3%，基線78.7%）、冷門備選6、落飛留意0、名單外18。冷門備選入三甲率31/110（28.2%），三甲主力入三甲率81/165（49.1%）。基本面與市場配對log loss差總和+13.1666（55場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.128、原始z=-3.128、修正門檻2.394、修正後p=0.0053，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計19.5勝對預期16.102勝（n=156）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 7號友贏威馳；2: 13號你知我寶；3: 2號絲王之王；4: 3號量子力奇；5: 11號爆出美麗；6: 12號金鑽精靈；7: 5號不同世界；8: 4號隨緣得勝；9: 9號開心滿滿；10: 1號勁無限；11: 6號潮州高球；12: 14號鬥志；13: 8號福盈；14: 10號天罡北斗",
      "note": "冠軍7號友贏威馳（名單外、臨場第10、快照獨贏51、最終50.0，獨贏派500.50）勝出；頭4名依次7號友贏威馳（名單外）、13號你知我寶（三甲主力）、2號絲王之王（三甲主力）、3號量子力奇（三甲主力）。名單馬名次：13號第2、2號第3、3號第4、6號第11、4號第8。臨場版log loss 4.1356、Brier 1.1225；初步版log loss 3.6029（冠軍初步排第10）；基本面參考log loss 2.7911、冠軍排第8。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回36.50；名單互搭無中連贏；位置Q 2,13派50.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[3, 4, 6]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照14:57至最終賠率）：中落飛以上組別[4, 11, 12]實際0勝對快照預期0.129勝（n=3）；冠軍7號尾段由快照51至最終50.0；最終市場log loss 4.1122 對臨場版 4.1356。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第6場14:46公佈12號金鑽精靈將負122磅（基線121磅），無名單內退出/換騎師觸發更正；臨場版14:58:48發出（margin 371秒）。賽後15:20 bet頁、15:21 racing頁兩源均無預計/暫定/研訊字眼，頭4名7/13/2/3同WIN/PLA/QIN/QPL派彩逐項一致，閘門通過先覆盤。全場名次同逐匹最終獨贏賠率由racing localresults頁讀取齊14匹。",
      "rank_prelim": 10,
      "rank_live": 10,
      "rank_correction": null,
      "rank_market": 10,
      "logloss_live": 4.135604,
      "logloss_correction": null,
      "logloss_market": 4.135604,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 13,
         "horse_name": "你知我寶",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 16.0
        },
        {
         "horse_no": 2,
         "horse_name": "絲王之王",
         "rank": 2,
         "pos": 3,
         "win_div": null,
         "pla_div": 20.5
        },
        {
         "horse_no": 3,
         "horse_name": "量子力奇",
         "rank": 3,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 6,
         "horse_name": "潮州高球",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 4,
         "horse_name": "隨緣得勝",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          2,
          13
         ],
         "names": [
          "絲王之王",
          "你知我寶"
         ],
         "div": 50.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 36.5,
        "payout_total": 36.5,
        "net": -63.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 7,
     "start_time_hkt": "15:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "熱氣球",
         "market_prob": 19.4,
         "market_rank": 1,
         "place_prob": 51.7,
         "fundamental_rank": 1,
         "odds": 4.2,
         "place_odds": 1.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.4%，獨贏4.2）；基本面參考排名第1；近6仗1勝、3次入三甲（3/1/2/5/4/10）；4檔、負132磅、評分56，奧爾民／韋達",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "好運年",
         "market_prob": 17.4,
         "market_rank": 2,
         "place_prob": 47.7,
         "fundamental_rank": 5,
         "odds": 4.7,
         "place_odds": 2.2,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（17.4%，獨贏4.7）；基本面參考排名第5；近6仗0勝、2次入三甲（4/2/9/6/2/4）；14檔、負122磅、評分46，潘頓／葉楚航",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 3,
         "horse_no": 5,
         "horse_name": "太子",
         "market_prob": 11.3,
         "market_rank": 3,
         "place_prob": 34.0,
         "fundamental_rank": 7,
         "odds": 7.2,
         "place_odds": 3.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（11.3%，獨贏7.2）；基本面參考排名第7；近6仗0勝、1次入三甲（2/9/5/7/12/4）；12檔、負132磅、評分56，梁家俊／伍鵬志",
         "risk": "基本面參考只排第7，同市場睇法有分歧；12檔偏外，沙田要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "潮流勇駒",
         "market_prob": 9.0,
         "market_rank": 4,
         "place_prob": 27.7,
         "fundamental_rank": 6,
         "odds": 9.1,
         "place_odds": 3.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.0%，獨贏9.1）；基本面參考排名第6；近6仗0勝、2次入三甲（11/2/7/6/2/8）；1檔、負124磅、評分48，黎應揚／黎昭昇；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率28%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 14,
         "horse_name": "傳承精神",
         "market_prob": 7.4,
         "market_rank": 5,
         "place_prob": 23.4,
         "fundamental_rank": 13,
         "odds": 11,
         "place_odds": 3.4,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（7.4%，獨贏11）；基本面參考排名第13；近5仗0勝、0次入三甲（6/5/8/11/8）；7檔、負120磅、評分44，田泰安／姚本輝；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率23%",
         "risk": "基本面參考只排第13，同市場睇法有分歧"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$502,193、位置池HK$338,172，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 12,
         "horse_name": "好運年",
         "market_prob": 21.5,
         "market_rank": 1,
         "place_prob": 55.7,
         "fundamental_rank": 5,
         "odds": 3.8,
         "place_odds": 1.8,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.5%，獨贏3.8）；基本面參考排名第5；近6仗0勝、2次入三甲（4/2/9/6/2/4）；14檔、負122磅、評分46，潘頓／葉楚航；落飛標籤中落飛（參考點初步版10:01至今+4.09個百分點）",
         "risk": "基本面參考只排第5，同市場睇法有分歧；14檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "熱氣球",
         "market_prob": 17.3,
         "market_rank": 2,
         "place_prob": 48.1,
         "fundamental_rank": 1,
         "odds": 4.7,
         "place_odds": 1.4,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（17.3%，獨贏4.7）；基本面參考排名第1；近6仗1勝、3次入三甲（3/1/2/5/4/10）；4檔、負132磅、評分56，奧爾民／韋達；落飛標籤退熱（參考點初步版10:01至今-2.08個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 3,
         "horse_no": 8,
         "horse_name": "赤雲武士",
         "market_prob": 9.9,
         "market_rank": 3,
         "place_prob": 30.6,
         "fundamental_rank": 2,
         "odds": 8.2,
         "place_odds": 2.7,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.9%，獨贏8.2）；基本面參考排名第2；近2仗0勝、1次入三甲（7/3）；3檔、負127磅、評分51，艾兆禮／廖康銘；落飛標籤中落飛（參考點初步版10:01至今+4.50個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "太子",
         "market_prob": 8.7,
         "market_rank": 4,
         "place_prob": 27.1,
         "fundamental_rank": 7,
         "odds": 9.4,
         "place_odds": 3.2,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.7%，獨贏9.4）；基本面參考排名第7；近6仗0勝、1次入三甲（2/9/5/7/12/4）；12檔、負132磅、評分56，梁家俊／伍鵬志；落飛標籤退熱（參考點初步版10:01至今-2.66個百分點）；爆冷訊號：入三甲概率27%唔低",
         "risk": "12檔偏外，沙田要蝕位；參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 5,
         "horse_no": 11,
         "horse_name": "潮流勇駒",
         "market_prob": 8.2,
         "market_rank": 5,
         "place_prob": 25.9,
         "fundamental_rank": 6,
         "odds": 9.9,
         "place_odds": 3.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.2%，獨贏9.9）；基本面參考排名第6；近6仗0勝、2次入三甲（11/2/7/6/2/8）；1檔、負124磅、評分48，黎應揚／黎昭昇；落飛標籤無明顯變化（參考點初步版10:01至今-0.73個百分點）；爆冷訊號：入三甲概率26%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至15:26，15:29發出，距開跑10分55秒）：市場頭5同初步版有變（初步版[3, 5, 11, 12, 14]→臨場[3, 5, 8, 11, 12]）（三甲主力12號、3號、8號，冷門備選5號、11號）。初步版至今最大升幅係8號赤雲武士（+4.50個百分點）。12號好運年獨贏3.8、市場勝率21.5%。獨贏池HK$8,273,530、位置池HK$7,048,189；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第7場（15:27核實）：無公佈事項，無退出/後備補上/換騎師/負磅更改/配備更改；後備1狼來了、2紫荊智芯未補上。開跑時間更正：bet WP頁同racing排位表均顯示15:40（ledger原記15:35），臨場版按15:40計margin。賠率並列：16.0倍2號、6號（排名7/8）。",
       "data_as_of": "2027-01-01T15:26:00+08:00",
       "issued_at": "2027-01-01T15:29:04+08:00"
      }
     ],
     "race_info": "彩園讓賽 1400米 第四班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 8,
      "winner_name": "赤雲武士",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍8號赤雲武士屬三甲主力（臨場排名第3、基本面參考第2、最終賠率5.8），頭4名：8號赤雲武士（三甲主力）、11號潮流勇駒（冷門備選）、2號超拍檔（名單外）、3號熱氣球（三甲主力）；名單馬名次：12號第9、3號第4、8號第1、5號第7、11號第2。累計56場：三甲主力命中32場（57.1%，基線60.9%）、3+2覆蓋38場（67.9%，基線78.7%）、冷門備選6、落飛留意0、名單外18。冷門備選入三甲率32/112（28.6%），三甲主力入三甲率82/168（48.8%）。基本面與市場配對log loss差總和+12.9646（56場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.064、原始z=-3.064、修正門檻2.394、修正後p=0.0065，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計20.5勝對預期16.285勝（n=159）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 8號赤雲武士；2: 11號潮流勇駒；3: 2號超拍檔；4: 3號熱氣球；5: 14號傳承精神；6: 7號貴族精英；7: 5號太子；8: 6號同心同夢；9: 12號好運年；10: 1號愛馬心；11: 4號天然數字；12: 13號開心孖寶；13: 9號彩虹七色；14: 10號開心瑰寶",
      "note": "冠軍8號赤雲武士（三甲主力、臨場第3、快照獨贏8.2、最終5.8，獨贏派58.00）勝出；頭4名依次8號赤雲武士（三甲主力）、11號潮流勇駒（冷門備選）、2號超拍檔（名單外）、3號熱氣球（三甲主力）。名單馬名次：12號第9、3號第4、8號第1、5號第7、11號第2。臨場版log loss 2.3086、Brier 0.9182；初步版log loss 2.9115（冠軍初步排第9）；基本面參考log loss 2.1065、冠軍排第2。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回58.00、位置回59.00；名單互搭中連贏8,11派521.50；位置Q 8,11派162.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[6, 8, 12]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照15:26至最終賠率）：中落飛以上組別[6, 7, 8]實際1勝對快照預期0.183勝（n=3）；冠軍8號尾段由快照8.2至最終5.8；最終市場log loss 1.9671 對臨場版 2.3086。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第7場15:27核實無退出/後備補上/換騎師，開跑時間官方更正15:40（ledger原記15:35）；臨場版15:29:04發出（快照15:26，margin 655秒）。賽後bet頁15:41-15:48未公佈、15:50顯示完整名次派彩無暫定/研訊字句；racing頁15:47-15:48預計派彩、15:51預計字句消失，頭4名8/11/2/3同WIN/PLA/QIN/QPL派彩兩源逐項一致，閘門通過先覆盤。全場名次同逐匹最終獨贏賠率由racing localresults頁讀取齊14匹。",
      "rank_prelim": 9,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 2.308553,
      "logloss_correction": null,
      "logloss_market": 2.308553,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 12,
         "horse_name": "好運年",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 3,
         "horse_name": "熱氣球",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 8,
         "horse_name": "赤雲武士",
         "rank": 3,
         "pos": 1,
         "win_div": 58.0,
         "pla_div": 20.0
        },
        {
         "horse_no": 5,
         "horse_name": "太子",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 11,
         "horse_name": "潮流勇駒",
         "rank": 5,
         "pos": 2,
         "win_div": null,
         "pla_div": 39.0
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          8,
          11
         ],
         "names": [
          "赤雲武士",
          "潮流勇駒"
         ],
         "div": 521.5
        },
        {
         "type": "QPL",
         "horses": [
          8,
          11
         ],
         "names": [
          "赤雲武士",
          "潮流勇駒"
         ],
         "div": 162.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 58.0,
        "payout_pla": 59.0,
        "payout_total": 117.0,
        "net": 17.0
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 8,
     "start_time_hkt": "16:10",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 7,
         "horse_name": "實力股",
         "market_prob": 22.6,
         "market_rank": 1,
         "place_prob": 60.4,
         "fundamental_rank": 1,
         "odds": 3.6,
         "place_odds": 1.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（22.6%，獨贏3.6）；基本面參考排名第1；近5仗2勝、5次入三甲（1/3/2/2/1）；1檔、負115磅、評分87，巴度／羅富全",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "首飾天空",
         "market_prob": 22.0,
         "market_rank": 2,
         "place_prob": 59.4,
         "fundamental_rank": 2,
         "odds": 3.7,
         "place_odds": 1.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（22.0%，獨贏3.7）；基本面參考排名第2；近6仗3勝、3次入三甲（11/4/1/4/1/1）；2檔、負128磅、評分103，奧爾民／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "翠紅",
         "market_prob": 12.7,
         "market_rank": 3,
         "place_prob": 39.8,
         "fundamental_rank": 4,
         "odds": 6.4,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.7%，獨贏6.4）；基本面參考排名第4；近6仗1勝、4次入三甲（3/3/3/5/1/6）；7檔、負135磅、評分110，艾兆禮／廖康銘",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 4,
         "horse_name": "好友心得",
         "market_prob": 10.1,
         "market_rank": 4,
         "place_prob": 32.6,
         "fundamental_rank": 8,
         "odds": 8.1,
         "place_odds": 2.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.1%，獨贏8.1）；基本面參考排名第8；近6仗0勝、1次入三甲（2/11/8/7/4/7）；6檔、負123磅、評分98，田泰安／大衛希斯；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率33%",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 5,
         "horse_name": "美麗星晨",
         "market_prob": 9.9,
         "market_rank": 5,
         "place_prob": 32.3,
         "fundamental_rank": 5,
         "odds": 8.2,
         "place_odds": 2.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.9%，獨贏8.2）；基本面參考排名第5；近6仗1勝、2次入三甲（4/1/5/9/2/9）；5檔、負117磅、評分92，班德禮／告東尼；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率32%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$311,882、位置池HK$178,453，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 3,
         "horse_name": "首飾天空",
         "market_prob": 27.1,
         "market_rank": 1,
         "place_prob": 68.5,
         "fundamental_rank": 2,
         "odds": 3.0,
         "place_odds": 1.7,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（27.1%，獨贏3.0）；基本面參考排名第2；近6仗3勝、3次入三甲（11/4/1/4/1/1）；2檔、負128磅、評分103，奧爾民／蔡約翰；落飛標籤中落飛（參考點初步版10:01至今+5.07個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 2,
         "horse_no": 7,
         "horse_name": "實力股",
         "market_prob": 23.9,
         "market_rank": 2,
         "place_prob": 64.0,
         "fundamental_rank": 1,
         "odds": 3.4,
         "place_odds": 1.6,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（23.9%，獨贏3.4）；基本面參考排名第1；近5仗2勝、5次入三甲（1/3/2/2/1）；1檔、負115磅、評分87，巴度／羅富全；落飛標籤輕微受注（參考點初步版10:01至今+1.27個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "翠紅",
         "market_prob": 10.3,
         "market_rank": 3,
         "place_prob": 34.4,
         "fundamental_rank": 4,
         "odds": 7.9,
         "place_odds": 2.8,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（10.3%，獨贏7.9）；基本面參考排名第4；近6仗1勝、4次入三甲（3/3/3/5/1/6）；7檔、負135磅、評分110，艾兆禮／廖康銘；落飛標籤退熱（參考點初步版10:01至今-2.44個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "美麗星晨",
         "market_prob": 9.5,
         "market_rank": 4,
         "place_prob": 31.9,
         "fundamental_rank": 5,
         "odds": 8.6,
         "place_odds": 1.7,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.5%，獨贏8.6）；基本面參考排名第5；近6仗1勝、2次入三甲（4/1/5/9/2/9）；5檔、負117磅、評分92，班德禮／告東尼；落飛標籤無明顯變化（參考點初步版10:01至今-0.49個百分點）；爆冷訊號：入三甲概率32%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 2,
         "horse_name": "手機錶霸",
         "market_prob": 9.0,
         "market_rank": 5,
         "place_prob": 30.7,
         "fundamental_rank": 3,
         "odds": 9.0,
         "place_odds": 2.6,
         "steam_label": "輕微受注",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（9.0%，獨贏9.0）；基本面參考排名第3；近6仗0勝、1次入三甲（7/2/7/10/10/5）；3檔、負134磅、評分109，黎應揚／呂健威；落飛標籤輕微受注（參考點初步版10:01至今+0.88個百分點）；爆冷訊號：基本面參考第3高過市場第5；入三甲概率31%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16:02，16:04發出，距開跑5分57秒）：市場頭5同初步版有變（初步版[1, 3, 4, 5, 7]→臨場[1, 2, 3, 5, 7]）（三甲主力3號、7號、1號，冷門備選5號、2號）。初步版至今最大升幅係3號首飾天空（+5.07個百分點）。3號首飾天空獨贏3.0、市場勝率27.1%。獨贏池HK$7,549,785、位置池HK$7,693,874；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名8/8同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：6號118磅，其餘基線值。更易事項第8場（16:02核實）：無退出/後備補上/換騎師；負磅事項：6號玩笑負118磅（01/01 15:50公佈，基線116磅）。",
       "data_as_of": "2027-01-01T16:02:00+08:00",
       "issued_at": "2027-01-01T16:04:02+08:00"
      }
     ],
     "race_info": "華商會挑戰盃（讓賽） 1400米 三級賽",
     "runners_count": 8,
     "review": {
      "winner_horse_no": 7,
      "winner_name": "實力股",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍7號實力股屬三甲主力（臨場排名第2、基本面參考第1、最終賠率2.3），頭4名：7號實力股（三甲主力）、5號美麗星晨（冷門備選）、6號玩笑（名單外）、4號好友心得（名單外）；名單馬名次：3號第8、7號第1、1號第7、5號第2、2號第5。累計57場：三甲主力命中33場（57.9%，基線60.9%）、3+2覆蓋39場（68.4%，基線78.7%）、冷門備選6、落飛留意0、名單外18。冷門備選入三甲率33/114（28.9%），三甲主力入三甲率83/171（48.5%）。基本面與市場配對log loss差總和+13.1077（57場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.097、原始z=-3.097、修正門檻2.394、修正後p=0.0058，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計21.5勝對預期16.677勝（n=162）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 7號實力股；2: 5號美麗星晨；3: 6號玩笑；4: 4號好友心得；5: 2號手機錶霸；6: 8號友瑩亮；7: 1號翠紅；8: 3號首飾天空",
      "note": "冠軍7號實力股（三甲主力、臨場第2、快照獨贏3.4、最終2.3，獨贏派23.50）勝出；頭4名依次7號實力股（三甲主力）、5號美麗星晨（冷門備選）、6號玩笑（名單外）、4號好友心得（名單外）。名單馬名次：3號第8、7號第1、1號第7、5號第2、2號第5。臨場版log loss 1.4306、Brier 0.6939；初步版log loss 1.4852（冠軍初步排第1）；基本面參考log loss 1.5737、冠軍排第1。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回23.50、位置回32.00；名單互搭中連贏5,7派76.50；位置Q 5,7派29.50（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[3]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照16:02至最終賠率）：中落飛以上組別[5, 7, 8]實際1勝對快照預期0.392勝（n=3）；冠軍7號尾段由快照3.4至最終2.3；最終市場log loss 1.0338 對臨場版 1.4306。",
      "news_note": "無已核實突發消息調整（news_adj=0）；更易事項第8場16:02核實無退出/後備補上/換騎師，6號玩笑負118磅（基線116磅，15:50公佈；賽果頁實際負磅118，投注頁列116，以更易事項/賽果頁118為準）；開跑時間官方更正16:10（原記16:05）；臨場版16:04:02發出（快照16:02，margin 357秒）。賽後racing頁16:17/16:20預計派彩、16:28預計字句消失列齊8匹；bet頁16:10-16:18未公佈、16:26/16:29顯示頭4名同全部派彩無暫定字句；頭4名7/5/6/4同WIN/PLA/QIN/QPL派彩兩源逐項一致，閘門通過先覆盤。全場名次同逐匹最終獨贏賠率由racing localresults頁讀取齊8匹。",
      "rank_prelim": 1,
      "rank_live": 2,
      "rank_correction": null,
      "rank_market": 2,
      "logloss_live": 1.430606,
      "logloss_correction": null,
      "logloss_market": 1.430606,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 3,
         "horse_name": "首飾天空",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 7,
         "horse_name": "實力股",
         "rank": 2,
         "pos": 1,
         "win_div": 23.5,
         "pla_div": 11.0
        },
        {
         "horse_no": 1,
         "horse_name": "翠紅",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "美麗星晨",
         "rank": 4,
         "pos": 2,
         "win_div": null,
         "pla_div": 21.0
        },
        {
         "horse_no": 2,
         "horse_name": "手機錶霸",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          5,
          7
         ],
         "names": [
          "美麗星晨",
          "實力股"
         ],
         "div": 76.5
        },
        {
         "type": "QPL",
         "horses": [
          5,
          7
         ],
         "names": [
          "美麗星晨",
          "實力股"
         ],
         "div": 29.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 23.5,
        "payout_pla": 32.0,
        "payout_total": 55.5,
        "net": -44.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 9,
     "start_time_hkt": "16:40",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "伯樂之星",
         "market_prob": 21.1,
         "market_rank": 1,
         "place_prob": 54.5,
         "fundamental_rank": 2,
         "odds": 3.9,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.1%，獨贏3.9）；基本面參考排名第2；近1仗0勝、1次入三甲（2）；14檔、負134磅、評分78，奧爾民／甘敏斯",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "超和平",
         "market_prob": 13.2,
         "market_rank": 2,
         "place_prob": 38.6,
         "fundamental_rank": 1,
         "odds": 6.2,
         "place_odds": 2.3,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.2%，獨贏6.2）；基本面參考排名第1；近6仗3勝、4次入三甲（4/2/1/1/8/1）；10檔、負132磅、評分76，梁家俊／巫偉傑",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "綫路滿貫",
         "market_prob": 9.1,
         "market_rank": 3,
         "place_prob": 28.1,
         "fundamental_rank": 7,
         "odds": 9.0,
         "place_odds": 3.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（9.1%，獨贏9.0）；基本面參考排名第7；近6仗0勝、0次入三甲（8/5/9/12/7/10）；12檔、負132磅、評分76，周俊樂／文家良",
         "risk": "基本面參考只排第7，同市場睇法有分歧；12檔偏外，沙田要蝕位"
        },
        {
         "rank": 4,
         "horse_no": 11,
         "horse_name": "綫路遠征",
         "market_prob": 8.9,
         "market_rank": 4,
         "place_prob": 27.5,
         "fundamental_rank": 6,
         "odds": 9.2,
         "place_odds": 2.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.9%，獨贏9.2）；基本面參考排名第6；近1仗0勝、0次入三甲（7）；3檔、負121磅、評分65，潘頓／羅富全；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率28%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 14,
         "horse_name": "嘉應領將",
         "market_prob": 8.7,
         "market_rank": 5,
         "place_prob": 27.0,
         "fundamental_rank": 10,
         "odds": 9.4,
         "place_odds": 3.3,
         "steam_label": "初步版首個快照",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（8.7%，獨贏9.4）；基本面參考排名第10；近績欄空白（初出/未有往績顯示），基本面資料較少；5檔、負120磅、評分64，巴度／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率27%",
         "risk": "基本面參考只排第10，同市場睇法有分歧；往績資料少，信心受限"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$553,387、位置池HK$392,636，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "伯樂之星",
         "market_prob": 24.1,
         "market_rank": 1,
         "place_prob": 60.6,
         "fundamental_rank": 2,
         "odds": 3.4,
         "place_odds": 1.9,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（24.1%，獨贏3.4）；基本面參考排名第2；近1仗0勝、1次入三甲（2）；14檔、負134磅、評分78，奧爾民／甘敏斯；落飛標籤中落飛（參考點初步版10:01至今+3.02個百分點）",
         "risk": "14檔偏外，沙田要蝕位"
        },
        {
         "rank": 2,
         "horse_no": 11,
         "horse_name": "綫路遠征",
         "market_prob": 13.9,
         "market_rank": 2,
         "place_prob": 41.0,
         "fundamental_rank": 6,
         "odds": 5.9,
         "place_odds": 1.3,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（13.9%，獨贏5.9）；基本面參考排名第6；近1仗0勝、0次入三甲（7）；3檔、負121磅、評分65，潘頓／羅富全；落飛標籤中落飛（參考點初步版10:01至今+4.95個百分點）",
         "risk": "基本面參考只排第6，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "超和平",
         "market_prob": 13.4,
         "market_rank": 3,
         "place_prob": 39.9,
         "fundamental_rank": 1,
         "odds": 6.1,
         "place_odds": 2.4,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（13.4%，獨贏6.1）；基本面參考排名第1；近6仗3勝、4次入三甲（4/2/1/1/8/1）；10檔、負132磅、評分76，梁家俊／巫偉傑；落飛標籤無明顯變化（參考點初步版10:01至今+0.18個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 5,
         "horse_name": "手機錶勁",
         "market_prob": 10.5,
         "market_rank": 4,
         "place_prob": 32.5,
         "fundamental_rank": 3,
         "odds": 7.8,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（10.5%，獨贏7.8）；基本面參考排名第3；近6仗1勝、2次入三甲（5/10/9/7/3/1）；1檔、負127磅、評分71，紀仁安／蘇偉賢；落飛標籤中落飛（參考點初步版10:01至今+1.94個百分點）；爆冷訊號：基本面參考第3高過市場第4；入三甲概率32%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "綫路新星",
         "market_prob": 9.0,
         "market_rank": 5,
         "place_prob": 28.4,
         "fundamental_rank": 4,
         "odds": 9.1,
         "place_odds": 3.2,
         "steam_label": "無明顯變化",
         "confidence": "低",
         "reason": "冷門備選：市場排名第5（9.0%，獨贏9.1）；基本面參考排名第4；近績資料有限；2檔、負126磅、評分70，何澤堯／呂健威；落飛標籤無明顯變化（參考點初步版10:01至今+0.70個百分點）；爆冷訊號：基本面參考第4高過市場第5；入三甲概率28%唔低",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至16:33，16:35發出，距開跑4分11秒）：市場頭5同初步版有變（初步版[1, 2, 3, 11, 14]→臨場[1, 2, 5, 6, 11]）（三甲主力1號、11號、2號，冷門備選5號、6號）。初步版至今最大升幅係11號綫路遠征（+4.95個百分點）。1號伯樂之星獨贏3.4、市場勝率24.1%。獨贏池HK$8,772,856、位置池HK$9,088,843；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅基線值，更易事項無變動。更易事項第9場（16:33-16:35核實）：「--」，無退出/後備補上/換騎師/負磅更改。",
       "data_as_of": "2027-01-01T16:33:00+08:00",
       "issued_at": "2027-01-01T16:35:48+08:00"
      }
     ],
     "race_info": "翠榕讓賽 1200米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 6,
      "winner_name": "綫路新星",
      "winner_group": "longshot2",
      "winner_group_label": "冷門備選",
      "structural": "冠軍6號綫路新星屬冷門備選（臨場排名第5、基本面參考第4、最終賠率7.5），頭4名：6號綫路新星（冷門備選）、5號手機錶勁（冷門備選）、1號伯樂之星（三甲主力）、3號綫路滿貫（名單外）；名單馬名次：1號第3、11號第5、2號第6、5號第2、6號第1。累計58場：三甲主力命中33場（56.9%，基線60.9%）、3+2覆蓋40場（69.0%，基線78.7%）、冷門備選7、落飛留意0、名單外18。冷門備選入三甲率35/116（30.2%），三甲主力入三甲率84/174（48.3%）。基本面與市場配對log loss差總和+13.2707（58場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.136、原始z=-3.136、修正門檻2.394、修正後p=0.0051，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計22.5勝對預期16.931勝（n=165）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 6號綫路新星；2: 5號手機錶勁；3: 1號伯樂之星；4: 3號綫路滿貫；5: 11號綫路遠征；6: 2號超和平；7: 10號官金騏；8: 13號威力心得；9: 9號幸運星球；10: 7號會長之寶；11: 12號皇家雅士；12: 14號嘉應領將；13: 8號多利勝駒；14: 4號智搏",
      "note": "冠軍6號綫路新星（冷門備選、臨場第5、快照獨贏9.1、最終7.5，獨贏派75.00）勝出；頭4名依次6號綫路新星（冷門備選）、5號手機錶勁（冷門備選）、1號伯樂之星（三甲主力）、3號綫路滿貫（名單外）。名單馬名次：1號第3、11號第5、2號第6、5號第2、6號第1。臨場版log loss 2.4086、Brier 0.9461；初步版log loss 2.4898（冠軍初步排第7）；基本面參考log loss 2.5716、冠軍排第4。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回75.00、位置回67.50；名單互搭中連贏5,6派374.00；位置Q 5,6派111.00、1,6派57.50、1,5派81.50（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[1, 5, 11]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照16:33至最終賠率）：中落飛以上組別[4, 6, 11]實際1勝對快照預期0.254勝（n=3）；冠軍6號尾段由快照9.1至最終7.5；最終市場log loss 2.2179 對臨場版 2.4086。",
      "news_note": "無已核實突發消息調整（news_adj=0）；臨場版16:35:48發出（快照16:33，margin 251秒，開跑16:40）。賽後bet頁16:45/16:48未公佈、16:52顯示全部派彩無暫定字句；racing頁16:48預計派彩、16:52預計字句消失列頭4名同派彩、16:59列齊14匹名次同獨贏賠率欄；頭4名6/5/1/3同WIN/PLA/QIN/QPL派彩兩源逐項一致，閘門通過先覆盤。全場名次同逐匹最終獨贏賠率由racing localresults頁（16:59）讀取，與bet WP頁（16:55，更新16:51）逐匹一致。",
      "rank_prelim": 7,
      "rank_live": 5,
      "rank_correction": null,
      "rank_market": 5,
      "logloss_live": 2.408612,
      "logloss_correction": null,
      "logloss_market": 2.408612,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "伯樂之星",
         "rank": 1,
         "pos": 3,
         "win_div": null,
         "pla_div": 15.0
        },
        {
         "horse_no": 11,
         "horse_name": "綫路遠征",
         "rank": 2,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "超和平",
         "rank": 3,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 5,
         "horse_name": "手機錶勁",
         "rank": 4,
         "pos": 2,
         "win_div": null,
         "pla_div": 28.5
        },
        {
         "horse_no": 6,
         "horse_name": "綫路新星",
         "rank": 5,
         "pos": 1,
         "win_div": 75.0,
         "pla_div": 24.0
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          5,
          6
         ],
         "names": [
          "手機錶勁",
          "綫路新星"
         ],
         "div": 374.0
        },
        {
         "type": "QPL",
         "horses": [
          5,
          6
         ],
         "names": [
          "手機錶勁",
          "綫路新星"
         ],
         "div": 111.0
        },
        {
         "type": "QPL",
         "horses": [
          1,
          6
         ],
         "names": [
          "伯樂之星",
          "綫路新星"
         ],
         "div": 57.5
        },
        {
         "type": "QPL",
         "horses": [
          1,
          5
         ],
         "names": [
          "伯樂之星",
          "手機錶勁"
         ],
         "div": 81.5
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 75.0,
        "payout_pla": 67.5,
        "payout_total": 142.5,
        "net": 42.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 10,
     "start_time_hkt": "17:15",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "綠至尊",
         "market_prob": 21.5,
         "market_rank": 1,
         "place_prob": 56.1,
         "fundamental_rank": 4,
         "odds": 3.8,
         "place_odds": 3.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.5%，獨贏3.8）；基本面參考排名第4；近1仗0勝、0次入三甲（9）；5檔、負135磅、評分80，潘頓／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 12,
         "horse_name": "健康波",
         "market_prob": 17.0,
         "market_rank": 2,
         "place_prob": 47.7,
         "fundamental_rank": 13,
         "odds": 4.8,
         "place_odds": 1.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（17.0%，獨贏4.8）；基本面參考排名第13；近3仗0勝、1次入三甲（3/7/12）；8檔、負119磅、評分64，蔡明紹／巫偉傑",
         "risk": "基本面參考只排第13，同市場睇法有分歧"
        },
        {
         "rank": 3,
         "horse_no": 2,
         "horse_name": "泰力",
         "market_prob": 15.4,
         "market_rank": 3,
         "place_prob": 44.3,
         "fundamental_rank": 2,
         "odds": 5.3,
         "place_odds": 1.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（15.4%，獨贏5.3）；基本面參考排名第2；近6仗1勝、3次入三甲（1/2/5/7/4/2）；4檔、負133磅、評分78，奧爾民／賀賢",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 7,
         "horse_name": "步風影",
         "market_prob": 9.1,
         "market_rank": 4,
         "place_prob": 28.5,
         "fundamental_rank": 1,
         "odds": 9.0,
         "place_odds": 3.1,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（9.1%，獨贏9.0）；基本面參考排名第1；近6仗2勝、3次入三甲（12/7/1/1/11/2）；6檔、負124磅、評分69，袁幸堯／伍鵬志；爆冷訊號：基本面參考第1高過市場第4；入三甲概率28%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 5,
         "horse_no": 6,
         "horse_name": "共享富裕",
         "market_prob": 5.8,
         "market_rank": 5,
         "place_prob": 19.0,
         "fundamental_rank": 7,
         "odds": 14,
         "place_odds": 3.5,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（5.8%，獨贏14）；基本面參考排名第7；近6仗1勝、1次入三甲（9/8/8/9/1/8）；10檔、負124磅、評分69，巴度／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率19%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$39,475、位置池HK$19,066，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 1,
         "horse_name": "綠至尊",
         "market_prob": 19.0,
         "market_rank": 1,
         "place_prob": 52.1,
         "fundamental_rank": 4,
         "odds": 4.3,
         "place_odds": 2.2,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（19.0%，獨贏4.3）；基本面參考排名第4；近1仗0勝、0次入三甲（9）；5檔、負135磅、評分80，潘頓／蔡約翰；落飛標籤退熱（參考點初步版10:01至今-2.44個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 2,
         "horse_no": 2,
         "horse_name": "泰力",
         "market_prob": 19.0,
         "market_rank": 2,
         "place_prob": 52.1,
         "fundamental_rank": 2,
         "odds": 4.3,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（19.0%，獨贏4.3）；基本面參考排名第2；近6仗1勝、3次入三甲（1/2/5/7/4/2）；4檔、負133磅、評分78，奧爾民／賀賢；落飛標籤中落飛（參考點初步版10:01至今+3.63個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 12,
         "horse_name": "健康波",
         "market_prob": 16.0,
         "market_rank": 3,
         "place_prob": 46.0,
         "fundamental_rank": 13,
         "odds": 5.1,
         "place_odds": 2.0,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（16.0%，獨贏5.1）；基本面參考排名第13；近3仗0勝、1次入三甲（3/7/12）；8檔、負119磅、評分64，蔡明紹／巫偉傑；落飛標籤無明顯變化（參考點初步版10:01至今-0.96個百分點）",
         "risk": "基本面參考只排第13，同市場睇法有分歧"
        },
        {
         "rank": 4,
         "horse_no": 7,
         "horse_name": "步風影",
         "market_prob": 12.4,
         "market_rank": 4,
         "place_prob": 37.5,
         "fundamental_rank": 1,
         "odds": 6.6,
         "place_odds": 2.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（12.4%，獨贏6.6）；基本面參考排名第1；近6仗2勝、3次入三甲（12/7/1/1/11/2）；6檔、負124磅、評分69，袁幸堯／伍鵬志；落飛標籤中落飛（參考點初步版10:01至今+3.33個百分點）；爆冷訊號：基本面參考第1高過市場第4；入三甲概率37%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 9,
         "horse_name": "自然動力",
         "market_prob": 5.8,
         "market_rank": 5,
         "place_prob": 19.2,
         "fundamental_rank": 10,
         "odds": 14,
         "place_odds": 4.6,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（5.8%，獨贏14）；基本面參考排名第10；近6仗1勝、1次入三甲（7/1/14/7/14/12）；11檔、負121磅、評分66，紀仁安／姚本輝；落飛標籤無明顯變化（參考點初步版10:01至今+0.40個百分點）；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號",
         "risk": "基本面參考只排第10，同市場睇法有分歧；11檔偏外，沙田要蝕位"
        }
       ],
       "summary": "臨場版（資料截至17:04，17:06發出，距開跑8分41秒）：市場頭5同初步版有變（初步版[1, 2, 6, 7, 12]→臨場[1, 2, 7, 9, 12]）（三甲主力1號、2號、12號，冷門備選7號、9號）。初步版至今最大升幅係2號泰力（+3.63個百分點）。1號綠至尊獨贏4.3、市場勝率19.0%。獨贏池HK$9,589,695、位置池HK$9,050,373；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：13號121磅，其餘基線值。更易事項第10場（17:01核實）：10號建測羣英由班德禮策騎（16:39公佈，原艾兆禮）；13號錶之勁勝將負121磅（16:53公佈，原119磅；WP頁仍列119，以更易事項為準）；無退出/後備補上。賠率並列：4.3倍1號、2號（排名1/2）；18.0倍4號、13號（排名7/8）。",
       "data_as_of": "2027-01-01T17:04:00+08:00",
       "issued_at": "2027-01-01T17:06:18+08:00"
      }
     ],
     "race_info": "櫻桃讓賽 1600米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 12,
      "winner_name": "健康波",
      "winner_group": "confidence3",
      "winner_group_label": "三甲主力",
      "structural": "冠軍12號健康波屬三甲主力（臨場排名第3、基本面參考第13、最終賠率5.5），頭4名：12號健康波（三甲主力）、2號泰力（三甲主力）、14號手到快來（名單外）、10號建測羣英（名單外）；名單馬名次：1號第8、2號第2、12號第1、7號第9、9號第12。累計59場：三甲主力命中34場（57.6%，基線60.9%）、3+2覆蓋41場（69.5%，基線78.7%）、冷門備選7、落飛留意0、名單外18。冷門備選入三甲率35/118（29.7%），三甲主力入三甲率86/177（48.6%）。基本面與市場配對log loss差總和+14.9597（59場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.342、原始z=-3.342、修正門檻2.394、修正後p=0.0025，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計22.5勝對預期17.245勝（n=167）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": true,
      "placements": "1: 12號健康波；2: 2號泰力；3: 14號手到快來；4: 10號建測羣英；5: 6號共享富裕；6: 8號浪漫鬥士；7: 3號日光明照；8: 1號綠至尊；9: 7號步風影；10: 5號膨才；11: 4號至尊高速；12: 9號自然動力；13: 13號錶之勁勝；14: 11號炎龍",
      "note": "冠軍12號健康波（三甲主力、臨場第3、快照獨贏5.1、最終5.5，獨贏派55.50）勝出；頭4名依次12號健康波（三甲主力）、2號泰力（三甲主力）、14號手到快來（名單外）、10號建測羣英（名單外）。名單馬名次：1號第8、2號第2、12號第1、7號第9、9號第12。臨場版log loss 1.8300、Brier 0.8062；初步版log loss 1.7721（冠軍初步排第2）；基本面參考log loss 3.5190、冠軍排第13。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回55.50、位置回32.00；名單互搭中連贏2,12派101.50；位置Q 2,12派42.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[2, 7]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照17:04至最終賠率）：中落飛以上組別[2, 7]實際0勝對快照預期0.314勝（n=2）；冠軍12號尾段由快照5.1至最終5.5；最終市場log loss 1.9122 對臨場版 1.8300。",
      "news_note": "無已核實突發消息調整（news_adj=0）；臨場版17:06:18發出（快照17:04，margin 521秒，開跑17:15）。賽後17:21兩源未公佈；17:25 bet頁顯示稍後公佈、racing頁「預計派彩」只列頭4；17:27起兩源公佈正式派彩無暫定字句；17:30 racing列齊14匹名次同逐匹最終獨贏賠率，17:31 bet重讀確認；頭4名12/2/14/10同WIN/PLA/QIN/QPL派彩兩源逐項一致，閘門通過先覆盤。",
      "rank_prelim": 2,
      "rank_live": 3,
      "rank_correction": null,
      "rank_market": 3,
      "logloss_live": 1.82996,
      "logloss_correction": null,
      "logloss_market": 1.82996,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 1,
         "horse_name": "綠至尊",
         "rank": 1,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 2,
         "horse_name": "泰力",
         "rank": 2,
         "pos": 2,
         "win_div": null,
         "pla_div": 14.0
        },
        {
         "horse_no": 12,
         "horse_name": "健康波",
         "rank": 3,
         "pos": 1,
         "win_div": 55.5,
         "pla_div": 18.0
        },
        {
         "horse_no": 7,
         "horse_name": "步風影",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 9,
         "horse_name": "自然動力",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QIN",
         "horses": [
          2,
          12
         ],
         "names": [
          "泰力",
          "健康波"
         ],
         "div": 101.5
        },
        {
         "type": "QPL",
         "horses": [
          2,
          12
         ],
         "names": [
          "泰力",
          "健康波"
         ],
         "div": 42.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 55.5,
        "payout_pla": 32.0,
        "payout_total": 87.5,
        "net": -12.5
       },
       "combo_data_missing": false
      }
     }
    },
    {
     "race_no": 11,
     "start_time_hkt": "17:50",
     "cards": [
      {
       "stage": "prelim",
       "picks": [
        {
         "rank": 1,
         "horse_no": 14,
         "horse_name": "閃電奇駿",
         "market_prob": 23.9,
         "market_rank": 1,
         "place_prob": 60.2,
         "fundamental_rank": 4,
         "odds": 3.4,
         "place_odds": 1.0,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（23.9%，獨贏3.4）；基本面參考排名第4；近6仗2勝、4次入三甲（2/1/4/1/3/7）；2檔、負115磅、評分60，艾兆禮／甘敏斯",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 2,
         "horse_no": 1,
         "horse_name": "綠野飛馳",
         "market_prob": 16.3,
         "market_rank": 2,
         "place_prob": 46.2,
         "fundamental_rank": 3,
         "odds": 5.0,
         "place_odds": 3.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.3%，獨贏5.0）；基本面參考排名第3；近6仗0勝、4次入三甲（5/2/6/2/2/2）；10檔、負133磅、評分78，奧爾民／蔡約翰",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 3,
         "horse_no": 3,
         "horse_name": "包裝明將",
         "market_prob": 12.9,
         "market_rank": 3,
         "place_prob": 38.5,
         "fundamental_rank": 1,
         "odds": 6.3,
         "place_odds": 2.8,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（12.9%，獨贏6.3）；基本面參考排名第1；近6仗2勝、3次入三甲（5/8/1/5/1/2）；6檔、負127磅、評分72，紀仁安／姚本輝",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        },
        {
         "rank": 4,
         "horse_no": 6,
         "horse_name": "大眾福星",
         "market_prob": 6.3,
         "market_rank": 4,
         "place_prob": 20.4,
         "fundamental_rank": 8,
         "odds": 13,
         "place_odds": 5.7,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（6.3%，獨贏13）；基本面參考排名第8；近6仗0勝、1次入三甲（4/4/13/8/2/7）；11檔、負124磅、評分69，艾道拿／羅富全；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率20%",
         "risk": "基本面參考只排第8，同市場睇法有分歧"
        },
        {
         "rank": 5,
         "horse_no": 8,
         "horse_name": "仁仁有餘",
         "market_prob": 6.3,
         "market_rank": 5,
         "place_prob": 20.4,
         "fundamental_rank": 6,
         "odds": 13,
         "place_odds": 4.6,
         "steam_label": "初步版首個快照",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（6.3%，獨贏13）；基本面參考排名第6；近6仗1勝、3次入三甲（2/2/12/4/5/1）；1檔、負120磅、評分65，黃智弘／方嘉柏；爆冷訊號：市場第4/5名覆蓋安排，無額外分歧訊號；入三甲概率20%",
         "risk": "初步版賠率未定型，臨場資金可改排名"
        }
       ],
       "summary": "無開盤/早上賠率快照，初步版係第一個快照，郁動鏈同落飛標籤臨場版（同初步版比較）先計。獨贏池HK$261,250、位置池HK$181,690，彩池未過百萬（細池）；賠率頁無逐匹投注額，強落飛要彩池份額升≥2pp先成立，未可核實，落飛留意初步版無馬。",
       "data_as_of": "2027-01-01T10:01+08:00",
       "issued_at": "2027-01-01T10:04:27+08:00"
      },
      {
       "stage": "live",
       "picks": [
        {
         "rank": 1,
         "horse_no": 14,
         "horse_name": "閃電奇駿",
         "market_prob": 21.4,
         "market_rank": 1,
         "place_prob": 56.0,
         "fundamental_rank": 4,
         "odds": 3.8,
         "place_odds": 1.7,
         "steam_label": "退熱",
         "confidence": "高",
         "reason": "三甲主力：市場排名第1（21.4%，獨贏3.8）；基本面參考排名第4；近6仗2勝、4次入三甲（2/1/4/1/3/7）；2檔、負115磅、評分60，巫顯東／甘敏斯；落飛標籤退熱（參考點初步版10:01至今-2.56個百分點）",
         "risk": "參考點至今市場勝率回落，資金支持減弱"
        },
        {
         "rank": 2,
         "horse_no": 3,
         "horse_name": "包裝明將",
         "market_prob": 16.6,
         "market_rank": 2,
         "place_prob": 46.8,
         "fundamental_rank": 1,
         "odds": 4.9,
         "place_odds": 1.6,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "三甲主力：市場排名第2（16.6%，獨贏4.9）；基本面參考排名第1；近6仗2勝、3次入三甲（5/8/1/5/1/2）；6檔、負127磅、評分72，紀仁安／姚本輝；落飛標籤中落飛（參考點初步版10:01至今+3.66個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 3,
         "horse_no": 1,
         "horse_name": "綠野飛馳",
         "market_prob": 14.5,
         "market_rank": 3,
         "place_prob": 42.3,
         "fundamental_rank": 3,
         "odds": 5.6,
         "place_odds": 2.1,
         "steam_label": "無明顯變化",
         "confidence": "高",
         "reason": "三甲主力：市場排名第3（14.5%，獨贏5.6）；基本面參考排名第3；近6仗0勝、4次入三甲（5/2/6/2/2/2）；10檔、負133磅、評分78，奧爾民／蔡約翰；落飛標籤無明顯變化（參考點初步版10:01至今-1.77個百分點）",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 4,
         "horse_no": 8,
         "horse_name": "仁仁有餘",
         "market_prob": 8.9,
         "market_rank": 4,
         "place_prob": 28.1,
         "fundamental_rank": 6,
         "odds": 9.1,
         "place_odds": 2.8,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第4（8.9%，獨贏9.1）；基本面參考排名第6；近6仗1勝、3次入三甲（2/2/12/4/5/1）；1檔、負120磅、評分65，黃智弘／方嘉柏；落飛標籤中落飛（參考點初步版10:01至今+2.67個百分點）；爆冷訊號：入三甲概率28%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        },
        {
         "rank": 5,
         "horse_no": 12,
         "horse_name": "包裝醒目",
         "market_prob": 8.1,
         "market_rank": 5,
         "place_prob": 25.8,
         "fundamental_rank": 5,
         "odds": 10,
         "place_odds": 4.5,
         "steam_label": "中落飛",
         "confidence": "高",
         "reason": "冷門備選：市場排名第5（8.1%，獨贏10）；基本面參考排名第5；近3仗1勝、2次入三甲（10/1/2）；9檔、負118磅、評分63，班德禮／大衛希斯；落飛標籤中落飛（參考點初步版10:01至今+3.33個百分點）；爆冷訊號：入三甲概率26%唔低；落飛標籤中落飛",
         "risk": "臨場版以T-3市場排名為決策點；尾段資金只記錄，唔改名單（已核實退出/換騎師除外）"
        }
       ],
       "summary": "臨場版（資料截至17:41，17:42發出，距開跑7分10秒）：市場頭5同初步版有變（初步版[1, 3, 6, 8, 14]→臨場[1, 3, 8, 12, 14]）（三甲主力14號、3號、1號，冷門備選8號、12號）。初步版至今最大升幅係3號包裝明將（+3.66個百分點）。14號閃電奇駿獨贏3.8、市場勝率21.4%。獨贏池HK$11,589,773、位置池HK$11,402,541；賠率頁無逐匹投注額，強落飛（要彩池份額升≥2個百分點）未可核實，最高標中落飛/輕微受注，排名6–10無強落飛，落飛留意無馬。欄位核對：賠率頁馬名14/14同基線及初步版程式核對一致；檔位/評分/騎師/練馬師/配備基線同初步版逐欄一致；負磅按官方更易事項調整：13號111磅，其餘基線值。更易事項第11場（17:42核實）：14號閃電奇駿由巫顯東策騎（16:58公佈，原艾兆禮）；13號長勝猛將將負111磅（17:28公佈，原117磅）；無退出/後備補上。",
       "data_as_of": "2027-01-01T17:41:00+08:00",
       "issued_at": "2027-01-01T17:42:49+08:00"
      }
     ],
     "race_info": "山林讓賽 1400米 第三班",
     "runners_count": 14,
     "review": {
      "winner_horse_no": 6,
      "winner_name": "大眾福星",
      "winner_group": "outside",
      "winner_group_label": "名單以外",
      "structural": "冠軍6號大眾福星屬名單外（臨場排名第6、基本面參考第8、最終賠率19.0），頭4名：6號大眾福星（名單外）、14號閃電奇駿（三甲主力）、1號綠野飛馳（三甲主力）、3號包裝明將（三甲主力）；名單馬名次：14號第2、3號第4、1號第3、8號未入頭4（官方未公佈第5名或以後名次）、12號未入頭4（官方未公佈第5名或以後名次）。累計60場：三甲主力命中34場（56.7%，基線60.9%）、3+2覆蓋41場（68.3%，基線78.7%）、冷門備選7、落飛留意0、名單外19。冷門備選入三甲率35/120（29.2%），三甲主力入三甲率88/180（48.9%）。基本面與市場配對log loss差總和+15.3250（60場，基本面較差為正）；挑戰者評估：今次試咗N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕），基本面改善z=-3.423、原始z=-3.423、修正門檻2.394、修正後p=0.0019，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」。強落飛組別累計0勝對T-3預期0.000勝（n=0）；尾段落飛組別累計22.5勝對預期17.540勝（n=169）。唔改方向/權重/3+2定義/決策點（改方向要達門檻加用戶批准）。",
      "top1_hit": false,
      "winner_in_list": false,
      "placements": "1: 6號大眾福星；2: 14號閃電奇駿；3: 1號綠野飛馳；4: 3號包裝明將",
      "note": "冠軍6號大眾福星（名單外、臨場第6、快照獨贏12、最終19.0，獨贏派197.00）勝出；頭4名依次6號大眾福星（名單外）、14號閃電奇駿（三甲主力）、1號綠野飛馳（三甲主力）、3號包裝明將（三甲主力）。名單馬名次：14號第2、3號第4、1號第3、8號未入頭4（官方未公佈第5名或以後名次）、12號未入頭4（官方未公佈第5名或以後名次）。臨場版log loss 2.6931、Brier 0.9874；初步版log loss 2.7712（冠軍初步排第4）；基本面參考log loss 3.0584、冠軍排第8。紙上（每匹$10 WIN/PLA，唔計組合）：名單獨贏回0.00、位置回35.50；名單互搭無中連贏；位置Q 1,14派37.00（只顯示，唔計紙上）。",
      "correction_note": "",
      "steam_note": "臨場落飛標籤：中落飛以上[3, 8, 12]；強落飛0匹（無逐匹投注額，未可核實）。尾段（快照17:41至最終賠率）：中落飛以上組別[12, 14]實際0勝對快照預期0.295勝（n=2）；冠軍6號尾段由快照12至最終19.0；最終市場log loss 3.1495 對臨場版 2.6931。",
      "news_note": "無已核實突發消息調整（news_adj=0）；臨場版17:42:49發出（快照17:41，margin 430秒，開跑17:50）；14號閃電奇駿換騎師巫顯東（16:58公佈）已入臨場版，13號長勝猛將111磅（17:28），無退出。賽後17:53 bet頁未公佈、17:59-18:01 racing頁「預計派彩」；18:02 racing改正式「派彩」、18:03 bet正式「賽果及派彩」、18:04 racing再讀不變；頭4名6/14/1/3同WIN/PLA/QIN/QPL派彩兩源逐項一致，無暫定字句，閘門通過先覆盤。",
      "rank_prelim": 4,
      "rank_live": 6,
      "rank_correction": null,
      "rank_market": 6,
      "logloss_live": 2.693098,
      "logloss_correction": null,
      "logloss_market": 2.693098,
      "dividends": {
       "per_horse": [
        {
         "horse_no": 14,
         "horse_name": "閃電奇駿",
         "rank": 1,
         "pos": 2,
         "win_div": null,
         "pla_div": 14.5
        },
        {
         "horse_no": 3,
         "horse_name": "包裝明將",
         "rank": 2,
         "pos": 4,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 1,
         "horse_name": "綠野飛馳",
         "rank": 3,
         "pos": 3,
         "win_div": null,
         "pla_div": 21.0
        },
        {
         "horse_no": 8,
         "horse_name": "仁仁有餘",
         "rank": 4,
         "pos": null,
         "win_div": null,
         "pla_div": null
        },
        {
         "horse_no": 12,
         "horse_name": "包裝醒目",
         "rank": 5,
         "pos": null,
         "win_div": null,
         "pla_div": null
        }
       ],
       "combos": [
        {
         "type": "QPL",
         "horses": [
          1,
          14
         ],
         "names": [
          "綠野飛馳",
          "閃電奇駿"
         ],
         "div": 37.0
        }
       ],
       "paper": {
        "stake_win": 50,
        "stake_pla": 50,
        "payout_win": 0,
        "payout_pla": 35.5,
        "payout_total": 35.5,
        "net": -64.5
       },
       "combo_data_missing": false
      }
     }
    }
   ],
   "summary": "2027-01-01（星期五）沙田「好運1月1」全日總結（框架 v1.2 市場主導 3+2，紙上分析，11場全覆盤，賽果逐場雙源核實門檻通過，派彩齊 WIN/PLA/QIN/QPL；數字全部由 ledger 程式重算）：今日冠軍組別——三甲主力5場（R2 6號騰雲絕影（臨場第2）、R5 5號威武星耀（臨場第2）、R7 8號赤雲武士（臨場第3）、R8 7號實力股（臨場第2）、R10 12號健康波（臨場第3））、冷門備選2場（R3 5號櫻花酒杯（臨場第4）、R9 6號綫路新星（臨場第5））、落飛留意0場、名單外4場（R1 10號果然僥倖（臨場第6）、R4 13號滿洛城（臨場第8）、R6 7號友贏威馳（臨場第10）、R11 6號大眾福星（臨場第6））；首選（市場頭名）0/11命中。今日三甲主力覆蓋5/11（45.5%，回測基線60.9%），3+2覆蓋7/11（63.6%，基線78.7%）；名單馬入頭3名共24匹次、入頭4名共29匹次。冷門備選入三甲率：今日7/22（31.8%），累計35/120（29.2%），入頭四累計45/120、贏8匹；三甲主力入三甲率今日17/33（51.5%），累計88/180（48.9%）（只加量度唔改3+2定義）。累計60場：三甲主力34場（56.7%對基線60.9%）、冷門備選7、落飛留意0、名單外19；3+2覆蓋41/60（68.3%對基線78.7%，細樣本照實披露）；首選累計11/60。準確度：今日臨場版log loss總和26.3140（平均2.3922），最終市場24.5989（平均2.2363）；初步版26.8244；基本面參考28.0028。累計60場臨場版總和133.2037（平均2.2201）、最終市場127.7541、基本面148.5287。方向評估（已計多重測試修正）：N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕）；基本面與市場配對log loss差總和+15.3250（60場，基本面較差為正），基本面改善原始z=-3.423、修正門檻2.394、修正後p=0.0019，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」，支持維持市場主導，唔加權、唔改方向/3+2定義/決策點（改方向要達門檻加用戶批准）。落飛組別：強落飛全日0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，累計0勝對預期0.000勝）；尾段中落飛以上組別累計22.5勝對T-3預期17.540勝（n=169），只記錄，唔構成改決策點證據。news_adj全日0次；臨場更正0次（R11 14號換騎師巫顯東16:58公佈已入臨場版，唔屬更正）。紙上ROI（每注$10、官方派彩）：累計60場首選獨贏-37.1%、三甲主力獨贏0.4%、3+2名單獨贏-16.1%、三甲主力位置-9.4%、3+2名單位置-12.1%；紙上量度，樣本遠未到200場深檢視門檻，唔作優勢聲稱。時間預算披露：11場臨場版margin（發出至開跑）——R1 371秒、R2 403秒、R3 386秒、R4 433秒、R5 277秒、R6 371秒、R7 655秒、R8 357秒、R9 251秒、R10 521秒、R11 430秒。全日11場全部251–655秒，全部達至少2分鐘margin目標，無一場遲發，無<60秒個案。工具寫入身份：全日同步經現有owner路徑（syncmeeting/recordreview/syncstatus/fixmeetingdisplay），無被拒/延遲報告。結構檢視結論：今日3+2覆蓋7/11低過基線，屬細樣本波動，未達改方向證據門檻；唔改（證據支持現行市場主導）。深檢視喺200場或20個賽日先做。下一賽日2027-01-06（星期三）跑馬地夜賽，賽前準備照常以官方賽期表/排位表核實。",
   "structural_conclusion": "結構檢視（2027-01-01 沙田11場，累計60場）：今日三甲主力5/11、3+2 7/11（基線60.9%/78.7%），累計三甲主力34/60、3+2 41/60；冷門備選入三甲率累計35/120（29.2%），三甲主力88/180（48.9%）；基本面改善z=-3.423（N=3、修正門檻2.394、修正後p=0.0019），係支持現行市場主導方法嘅證據，唔加權、唔改3+2定義；強落飛0匹未可測，尾段落飛22.5勝對預期17.540勝（n=169）只記錄。11場臨場版margin全部251–655秒達標。深檢視喺200場或20個賽日先做；改方向要達門檻加用戶批准。"
  }
 ],
 "cumulative": {
  "races_reviewed": 60,
  "top1_hits_live": 11,
  "winner_in_top3_live": 34,
  "winner_in_top5_live": 41,
  "winner_groups": {
   "confidence3": 34,
   "longshot2": 7,
   "watch": 0,
   "outside": 19
  },
  "longshot_measurement": {
   "longshot_total": 120,
   "longshot_top3": 35,
   "longshot_top4": 45,
   "longshot_wins": 8,
   "confidence3_total": 180,
   "confidence3_top3": 88,
   "longshot_top3_pct": 29.2,
   "longshot_top4_pct": 37.5,
   "confidence3_top3_pct": 48.9
  },
  "baselines": {
   "confidence3": 0.609,
   "top5": 0.7866
  },
  "logloss_live_avg": 2.2201,
  "logloss_market_avg": 2.2201,
  "paper_roi_note": "Paper only ($10 units, official dividends); ROI requires T-3 decision odds and official dividends. After 60 reviewed races: top1 WIN -37.1%, 3+2 list WIN -16.1%, 3+2 list PLA -12.1%. No edge claim before 200 reviewed races."
 },
 "structural_conclusion": {
  "conclusion": "結構檢視（2027-01-01 沙田11場，累計60場）：今日三甲主力5/11、3+2 7/11（基線60.9%/78.7%），累計三甲主力34/60、3+2 41/60；冷門備選入三甲率累計35/120（29.2%），三甲主力88/180（48.9%）；基本面改善z=-3.423（N=3、修正門檻2.394、修正後p=0.0019），係支持現行市場主導方法嘅證據，唔加權、唔改3+2定義；強落飛0匹未可測，尾段落飛22.5勝對預期17.540勝（n=169）只記錄。11場臨場版margin全部251–655秒達標。深檢視喺200場或20個賽日先做；改方向要達門檻加用戶批准。",
  "detail": "2027-01-01（星期五）沙田「好運1月1」全日總結（框架 v1.2 市場主導 3+2，紙上分析，11場全覆盤，賽果逐場雙源核實門檻通過，派彩齊 WIN/PLA/QIN/QPL；數字全部由 ledger 程式重算）：今日冠軍組別——三甲主力5場（R2 6號騰雲絕影（臨場第2）、R5 5號威武星耀（臨場第2）、R7 8號赤雲武士（臨場第3）、R8 7號實力股（臨場第2）、R10 12號健康波（臨場第3））、冷門備選2場（R3 5號櫻花酒杯（臨場第4）、R9 6號綫路新星（臨場第5））、落飛留意0場、名單外4場（R1 10號果然僥倖（臨場第6）、R4 13號滿洛城（臨場第8）、R6 7號友贏威馳（臨場第10）、R11 6號大眾福星（臨場第6））；首選（市場頭名）0/11命中。今日三甲主力覆蓋5/11（45.5%，回測基線60.9%），3+2覆蓋7/11（63.6%，基線78.7%）；名單馬入頭3名共24匹次、入頭4名共29匹次。冷門備選入三甲率：今日7/22（31.8%），累計35/120（29.2%），入頭四累計45/120、贏8匹；三甲主力入三甲率今日17/33（51.5%），累計88/180（48.9%）（只加量度唔改3+2定義）。累計60場：三甲主力34場（56.7%對基線60.9%）、冷門備選7、落飛留意0、名單外19；3+2覆蓋41/60（68.3%對基線78.7%，細樣本照實披露）；首選累計11/60。準確度：今日臨場版log loss總和26.3140（平均2.3922），最終市場24.5989（平均2.2363）；初步版26.8244；基本面參考28.0028。累計60場臨場版總和133.2037（平均2.2201）、最終市場127.7541、基本面148.5287。方向評估（已計多重測試修正）：N=3個觀察（基本面配對差、尾段落飛組別、強落飛組別〔0匹，未可測〕）；基本面與市場配對log loss差總和+15.3250（60場，基本面較差為正），基本面改善原始z=-3.423、修正門檻2.394、修正後p=0.0019，判定「呢個係支持現行方法嘅證據（基本面明顯差過市場）」，支持維持市場主導，唔加權、唔改方向/3+2定義/決策點（改方向要達門檻加用戶批准）。落飛組別：強落飛全日0匹（賠率頁無逐匹投注額，強落飛門檻未可核實，累計0勝對預期0.000勝）；尾段中落飛以上組別累計22.5勝對T-3預期17.540勝（n=169），只記錄，唔構成改決策點證據。news_adj全日0次；臨場更正0次（R11 14號換騎師巫顯東16:58公佈已入臨場版，唔屬更正）。紙上ROI（每注$10、官方派彩）：累計60場首選獨贏-37.1%、三甲主力獨贏0.4%、3+2名單獨贏-16.1%、三甲主力位置-9.4%、3+2名單位置-12.1%；紙上量度，樣本遠未到200場深檢視門檻，唔作優勢聲稱。時間預算披露：11場臨場版margin（發出至開跑）——R1 371秒、R2 403秒、R3 386秒、R4 433秒、R5 277秒、R6 371秒、R7 655秒、R8 357秒、R9 251秒、R10 521秒、R11 430秒。全日11場全部251–655秒，全部達至少2分鐘margin目標，無一場遲發，無<60秒個案。工具寫入身份：全日同步經現有owner路徑（syncmeeting/recordreview/syncstatus/fixmeetingdisplay），無被拒/延遲報告。結構檢視結論：今日3+2覆蓋7/11低過基線，屬細樣本波動，未達改方向證據門檻；唔改（證據支持現行市場主導）。深檢視喺200場或20個賽日先做。下一賽日2027-01-06（星期三）跑馬地夜賽，賽前準備照常以官方賽期表/排位表核實。"
 },
 "pending_direction_proposal": null,
 "backtest_table": {
  "primary": [
   {
    "metric": "準確度分數（log loss，越低越好）",
    "market": "2.0235",
    "v1": "2.2111"
   },
   {
    "metric": "首選命中率",
    "market": "30.2%",
    "v1": "25.8%"
   },
   {
    "metric": "冠軍入三甲主力（頭三名）",
    "market": "60.9%",
    "v1": "約 55%"
   },
   {
    "metric": "冠軍入 3+2（頭五名）",
    "market": "78.7%",
    "v1": "—"
   },
   {
    "metric": "紙上回報（跟首選買獨贏，假設）",
    "market": "-17.8%",
    "v1": "-18.4%"
   }
  ],
  "note": "差距 +0.1877（z = 14.2）；最佳變體（基本面權重 0.05）2.0263，仍差過市場（差 +0.0029）。",
  "data_source": "數據來源：HKJC 官方 2023-09-01 至 2026-12-13 共 2,834 場、35,084 行出賽紀錄，剔除後評估 2,817 場。"
 },
 "steam_thresholds": [
  {
   "label": "強落飛",
   "rule": "勝率升 ≥3pp ＋ 賠率縮 ≥15% ＋ 彩池份額升 ≥2pp"
  },
  {
   "label": "中落飛",
   "rule": "勝率升 ≥1.5pp ＋（賠率縮 ≥8% 或彩池份額升 ≥1pp）"
  },
  {
   "label": "輕微受注",
   "rule": "勝率升 ≥0.75pp"
  },
  {
   "label": "退熱",
   "rule": "勝率跌 ≥2pp"
  },
  {
   "label": "疑似集中資金",
   "rule": "強落飛 ＋ 投注速度 ≥ 同場中位數 2 倍（只係彩池形態，唔證明大戶身份）"
  }
 ],
 "race_day_flow": [
  {
   "step": "1 初步分析",
   "detail": "賽日下午按賽事資料同基本面參考出初步名單（市場概率未開售時以基本面參考排序，標明未有市場）。"
  },
  {
   "step": "2 臨場監察",
   "detail": "開跑前持續快照賠率同彩池（T-60/30/15/10/5/3/1），T-3 市場排名出臨場版 3+2，突發消息已核實先入調整（上限 ±0.35）。"
  },
  {
   "step": "3 重大變化更正",
   "detail": "臨場版發出後只有已核實退賽（含後備補上）或騎師更換先出更正版，原版保留；純賠率/落飛變動唔推翻名單。"
  },
  {
   "step": "4 逐場覆盤",
   "detail": "賽後逐場記錄冠軍出自邊組、命中同準確度，累計監察指標，達證據門檻先提出方向建議。"
  }
 ],
 "backtest_recent": {
  "data": "HKJC 官方本地賽果 2023-09-01 至 2026-12-13，2,834 場、35,084 行出賽紀錄；評估 2,817 場",
  "primary_window_2024_09_onwards": {
   "races": 1987,
   "market_logloss": 2.0235,
   "market_top1": 0.302,
   "market_top3": 0.609,
   "market_top5": 0.7866,
   "v1_logloss": 2.2111,
   "v1_top1": 0.2582,
   "diff": 0.1877,
   "z": 14.2,
   "best_variant_T4_w005_logloss": 2.0263,
   "best_variant_diff": 0.0029,
   "paper_roi_market_top1": -0.1777,
   "paper_roi_v1_top1": -0.1835
  },
  "test_window_2025_09_onwards": {
   "races": 1140,
   "market_logloss": 2.0461,
   "v1_logloss": 2.2483,
   "diff": 0.2022,
   "z": 11.6
  },
  "plain_language": "跟市場揀第一名 100 場中約 30 場；跟舊 v1 混合約 26 場；冠軍喺頭三名入面市場約 61%、v1 約 55%"
 },
 "backtest_old": {
  "data": "2008–2018 歷史數據，主窗 2014–2018 共 3,603 場",
  "market_logloss": 2.016,
  "v1_logloss": 2.1714,
  "strong_steam_increment_pp": -0.32
 },
 "definitions": {
  "final_probability": "市場概率（賠率正規化）；臨場版 = T-3 市場概率 × 已核實突發消息調整（上限 ±0.35）",
  "fundamental": "權重 0，只作解釋同覆盤參考；顯示用溫度 T=4 校準",
  "steam": "權重 0，只作落飛標籤同覆盤分組；強落飛門檻：概率升 ≥3pp、賠率縮 ≥15%、彩池份額升 ≥2pp；疑似集中資金 = 強落飛 + 投注速度 ≥ 中位數 2 倍（只係彩池形態，唔證明大戶身份）",
  "value_candidates": "已暫停，直至有挑戰者樣本外顯著贏 T-3 市場",
  "snapshots": "T-60/T-30/T-15/T-10/T-5/T-3/T-1 賠率同彩池快照；臨場分析喺開跑前 3–5 分鐘",
  "selection": "三甲主力 = 最終排名 1–3；冷門備選 = 排名 4–5（附賠率、落飛標籤、模型參考排名、爆冷訊號）；落飛留意 = 排名 6–10 且強落飛，只作留意、獨立覆盤",
  "selection_evidence": "2024-09 起 1,987 場官方重跑：三甲主力覆蓋冠軍 60.9%，3+2 覆蓋 78.7%；模型分歧揀冷門只有 70.7%，已否決",
  "late_correction": "決策點係開跑前 3 分鐘（T-3）市場排名；臨場版發出後，純賠率/落飛變動唔推翻名單，只記錄覆盤；已核實退賽（含後備補上）或騎師更換先觸發即時更正版，原版保留、兩版一齊覆盤"
 },
 "governance": "方向/權重變更要證據達門檻（挑戰者樣本外配對 log loss 顯著贏 T-3 市場，z ≥ max(2, 多重測試修正門檻)：試得越多挑戰者，門檻越高，N=3→2.39、N=5→2.58、N=10→2.81、N=20→3.02；且差異具實質意義）加用戶批准；未批准唔套用；沉默唔等於批准",
 "watch_metrics": [
  "冠軍出自邊組（三甲主力／冷門備選／落飛留意／名單以外）累計分佈，對照 60.9%／78.7% 基線",
  "冷門備選入三甲率（入三甲匹數／冷門備選總匹數，連三甲主力入三甲率對照）",
  "基本面（T=4）與市場配對 log loss 差同 z（累計）",
  "強落飛組別實際勝率 vs T-3 市場預期（增量 pp）",
  "突發消息調整命中紀錄",
  "深覆盤：每 200 場或 20 個賽日"
 ]
};
