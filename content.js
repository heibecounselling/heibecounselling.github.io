/*
 * 網站文字內容 Website text
 * ------------------------------------------------------------
 * 所有頁面的中英文文字都在這個檔案。zh = 中文，en = 英文。
 * 修改方法：只改引號 ' ' 或 " " 裡面的文字，不要刪除引號、逗號、括號。
 * 英文用單引號 ' ' 包住的句子中如有撇號（例如 I'm），要寫成 I\'m。
 * 想換行（例如常見問題答案）可以寫 \n。
 *
 * All Chinese and English wording for every page is in this file.
 * Only change text inside the quotes; keep quotes, commas and brackets.
 */
window.CONTENT = {};

/* ============================================================
 * 首頁 Home page (index.html)
 * ============================================================ */
window.CONTENT.home = {
      zh: {
        nav: { about: '關於我', owners: '服務內容', vets: '獸醫同業專區', blog: '隨筆手記', faq: '常見問題', book: '預約服務', resources: '衛教資源', assessment: '寵物離世哀傷評估', petLossZone: '寵物離世專區', caregiverZone: '照顧者情緒支援專區' },
        hero: {
          eyebrow: '寵物哀傷輔導 · 獸醫業界心理支援',
          l1: '用獸醫的角度照顧動物，', l2: '用輔導的視角理解人',
          body: '無論你正面對毛孩離世、照顧患病毛孩的疲累，還是在獸醫工作中感到身心疲憊，這裡是一個可以慢慢說、不必急著堅強的空間。',
          body2: '我希望為你提供一個溫暖、安全、不批判的空間，讓你按自己的步伐，探索和整理你的經歷與感受。哀傷沒有時間表，也沒有「應該」怎樣走過。無論是失去毛孩、照顧路上的疲累，還是工作中那些放不下的時刻，我都會和你一起整理你的故事，慢慢找到帶著愛繼續前行的方式。',
          cta: '了解服務', cta2: '關於 Dr. Heibe', ig: '在 Instagram 找到我', igB: '分享寵物哀傷、照顧者情緒和獸醫身心健康的日常小提醒。',
          launch: '輔導服務已開放登記，歡迎先預約 20 分鐘免費諮詢。',
          p1: '我是寵物主人', p1d: '失去毛孩、照顧年老或患病的毛孩、面對艱難的醫療抉擇',
          p2: '我是獸醫同業', p2d: '為獸醫、獸醫護士及診所團隊而設的心理支援'
        },
        about: {
          eyebrow: '關於 DR. HEIBE',
          title: '關於 Dr. Heibe',
          p1: '我是 Dr. Heibe，香港註冊獸醫（Lau Wing Chi, DVM），亦是受專業訓練的輔導員。',
          p2: '我的第一隻狗離開已經差不多十年。那份不捨和感謝，是我成為獸醫、後來修讀輔導的起點。我見過很多主人在寵物生病的時候，承受著很大的情緒壓力。在急症室裡，我經常陪伴家庭面對突如其來的離別與艱難抉擇，也看見同事們在高壓下默默承受的情緒。這些經歷令我想更好地支援這些同樣愛寵物的人，於是我修讀了輔導。',
          p3: '我明白寵物生病和主人面對離世是怎樣的過程，也受過輔導學的專業訓練。因此，我希望透過我的專業，為主人和照顧者提供一個空間，讓你慢慢整理自己的感受，用自己的步伐走過哀傷。除了寵物主人和照顧者，我也陪伴正在面對焦慮、情緒低落、工作壓力、人際關係困擾或人生轉變的成年人。無論你帶著甚麼來到這裡，我都希望和你一起慢慢整理感受，找回屬於你的力量。',
          approachTitle: '我的取向',
          approach: [ { v: '尊重每個人的選擇', d: '珍視人和寵物之間獨特的關係' }, { v: '按你的步伐', d: '以適合你的輔導手法進行' }, { v: '明白醫療決定背後的掙扎', d: '結合獸醫臨床經驗，但不提供醫療診斷或第二意見' }, { v: '需要時轉介合適的專業資源', d: '如需要超出服務範圍，會協助轉介' }, { v: '保密原則', d: '遵守 HKPCA 的守則規範' } ],
          qualTitle: '資歷',
          qual: [ { v: '香港專業輔導協會（HKPCA）會員及候選認證輔導員' }, { v: '大灣區心理及輔導協會（GBPCA）註冊輔導員' }, { v: '哀傷輔導基礎證書：陪伴走過哀悼與復原（Resilience For The Time）' }, { v: '藝術治療哀傷輔導證書（聖雅各福群會）' }, { v: '香港大學社會科學碩士（輔導學）' }, { v: '獸醫學學士（DVM），ISVPS 急症及重症醫學基礎證書' }, { v: '香港獸醫管理局註冊獸醫' } ],
          areaTitle: '輔導範疇',
          areas: [ { g: '寵物哀傷及照顧' }, { v: '寵物離世及哀傷' }, { v: '預期性哀傷' }, { v: '臨終及醫療決定' }, { v: '照顧者壓力' }, { g: '工作與獸醫業界' }, { v: '職場壓力與倦怠' }, { v: '同理疲勞' }, { v: '事業與身份發展' }, { g: '情緒及生活' }, { v: '焦慮' }, { v: '情緒低落及抑鬱' }, { v: '人際及依附關係' }, { v: '人生轉變適應' }, { v: '一般心理健康' } ],
          methodTitle: '輔導手法',
          method: [ { v: '人本取向（Person-centered Approach）' }, { v: '敘事治療（Narrative Therapy）' }, { v: '接納與承諾治療（ACT）' }, { v: '情緒取向治療（Emotionally Focused Therapy, EFT）' }, { v: '藝術及表達性技巧' } ],
          more: '查看完整背景及經歷 →',
          momentsLink: '查看活動花絮 →'
        },
        owners: {
          eyebrow: '給寵物主人',
          title: '陪你走過與寵物告別的路',
          intro: '失去寵物，或者照顧一隻長期患病的寵物，都可能令人很累、很沮喪，甚至有時會覺得孤單。身邊的人未必理解你，但這份感受是真實的。',
          processLink: '了解服務 →',
          moreLabel: '更多',
          moreLinks: [
            { title: '了解輔導如何幫助你', href: '/what-is-counselling.html' },
            { title: '瀏覽更多身心資源', href: '#resources' },
            { title: '有關預約服務的常見問題', href: '#faq' }
          ],
          items: [
            { n: 1, title: '寵物哀傷輔導', sub: 'Pet Bereavement Counselling', body: '寵物離世前後的哀傷、內疚、思念，以及適應生活的轉變。' },
            { n: 2, title: '照顧者情緒支援', sub: 'Caregiver Emotional Support', body: '照顧長期患病或年老寵物時的壓力、疲累和情緒起伏。' },
            { n: 3, title: '同路人小組和心理健康活動', sub: 'Support Group and Activities', body: '認識其他同路人，成為彼此的陪伴者，從活動中感受彼此療癒的過程。' },
            { n: 4, title: '成人心理健康輔導', sub: 'Adult Mental Health', body: '在安全、保密且具支持性的環境中，探索與處理情緒困擾、壓力、人際關係及生活適應等問題，包括焦慮、抑鬱、強烈情緒波動、失眠、職場或學業壓力。' },
            { n: 5, title: '心理教育', sub: 'Psychoeducation', body: '認識自己的情緒狀況、寵物罹患疾病或離世的失落及哀傷過程，學習照顧自己的方法。' }
          ],
          blogTitle: '衛教文章', blogMore: '查看全部 →', blogPosts: [ { title: "寵物離世後，陪你認識哀傷", href: "/pet-loss-grief.html" }, { title: "末期病患：如何陪自己走過「放手」的掙扎", href: "/letting-go.html" }, { title: "輔導的作用：哀傷輔導可以怎樣幫助你", href: "/counselling-approach.html" } ],
          note: '了解自己的身心狀況 →'
        },
        vets: {
          eyebrow: '給獸醫同業',
          title: '獸醫，你也值得被好好照顧',
          intro: '職場壓力、高強度溝通與情緒負荷，不該只靠自己撐過去。',
          items: [
            { tag: '機構', title: '機構身心工作坊／講座', body: '職業倦怠的認識與預防、臨床有效溝通、職場壓力調適、身心健康自我覺察等。' },
            { tag: '個人', title: '獸醫／醫護一對一輔導', body: '處理職業倦怠、壓力或個人議題的一對一情緒支援。' },
            { tag: '轉介', title: '正式轉介合作方案', body: '與診所建立轉介流程，讓面對安樂死、離世的寵物主人得到支援。' },
            { tag: '團隊', title: '團隊身心健康活動', body: '正念紓壓、團體支持活動，依團隊人數與時間彈性安排。' }
          ],
          eap: '方案可依診所或機構的規模與需求客製，歡迎洽談報價。',
          cta: '了解合作方案 →',
          blogTitle: '衛教文章', blogMore: '閱讀全文 →', blogPosts: [ { title: "認識獸醫行業的Burnout：不是你不夠堅強", href: "/vet-burnout.html" } ], blogShare: '分享你的想法與故事 →'
        },
        process: {
          eyebrow: '輔導流程', cta: '預約服務',
          title: '三個步驟，按你的步伐開始',
          steps: [
            { n: '01', title: '預約', body: '先預約 20 分鐘免費諮詢，直接在網上選擇合適的時間。' },
            { n: '02', title: '初次傾談', body: '了解你的需要與目標，一起決定最適合你的輔導方式。' },
            { n: '03', title: '持續陪伴', body: '按你的步伐進行輔導，所有內容均嚴格保密。' }
          ],
          format: [ { v: '面談或網上視像' }, { v: '每節 50 或 75 分鐘' }, { v: '粵語／國語／英語' } ]
        },
        booking: {"eyebrow": "預約服務", "title": "選擇適合你的服務", "body": "你可以先預約 20 分鐘免費諮詢，了解個人輔導是否適合你；也可以登記參加小組或工作坊，我會把近期活動的日期和詳情電郵給你。", "svc": [{"tag": "一對一", "title": "個人輔導", "meta": "面談或網上視像 · 50 分鐘 HK$1,180／75 分鐘 HK$1,680", "body": "寵物哀傷、照顧者壓力、醫療決定後的情緒，以及獸醫同業的工作壓力。", "note": "*首節網上輔導，可以半價預約服務（50 分鐘 HK$590／75 分鐘 HK$840）。", "cta": "預約服務", "href": "#consult"}, {"tag": "小組 · 4–6 人", "title": "寵物哀傷敘事治療團體", "meta": "面談 · 小組形式", "body": "透過敘事治療，在同路人之間重新述說你和牠的故事，整理思念，找到繼續連結的方式。", "cta": "電郵登記", "href": "mailto:dr.heibelau.work@gmail.com?subject=%E7%99%BB%E8%A8%98%EF%BC%9A%E5%AF%B5%E7%89%A9%E5%93%80%E5%82%B7%E6%95%98%E4%BA%8B%E6%B2%BB%E7%99%82%E5%9C%98%E9%AB%94&body=%E5%A7%93%E5%90%8D%EF%BC%9A%0A%E9%9B%BB%E8%A9%B1%EF%BC%9A%0A%E5%AF%B5%E7%89%A9%E7%9A%84%E5%90%8D%E5%AD%97%E5%8F%8A%E7%A8%AE%E9%A1%9E%EF%BC%9A%0A%E6%96%B9%E4%BE%BF%E7%9A%84%E6%97%A5%E5%AD%90%E6%88%96%E6%99%82%E6%AE%B5%EF%BC%9A%0A"}, {"tag": "工作坊 · 上限 15 人", "title": "照顧者藝術工作坊", "meta": "面談 · 工作坊形式", "body": "給正在照顧年老或患病寵物的你：透過藝術創作，放下一點疲累，照顧自己的情緒。", "cta": "電郵登記", "href": "mailto:dr.heibelau.work@gmail.com?subject=%E7%99%BB%E8%A8%98%EF%BC%9A%E7%85%A7%E9%A1%A7%E8%80%85%E8%97%9D%E8%A1%93%E5%B7%A5%E4%BD%9C%E5%9D%8A&body=%E5%A7%93%E5%90%8D%EF%BC%9A%0A%E9%9B%BB%E8%A9%B1%EF%BC%9A%0A%E7%85%A7%E9%A1%A7%E4%B8%AD%E7%9A%84%E5%AF%B5%E7%89%A9%E5%8F%8A%E6%83%85%E6%B3%81%EF%BC%9A%0A%E6%96%B9%E4%BE%BF%E7%9A%84%E6%97%A5%E5%AD%90%E6%88%96%E6%99%82%E6%AE%B5%EF%BC%9A%0A"}], "groupNote": "按「電郵登記」會開啟電郵，寫上你的資料後寄出即可。收到登記後，我會把近期活動的日期和詳情電郵給你，你可以按自己的時間選擇和報名。", "consentH": "預約或登記即表示同意", "consent": "預約免費諮詢或以電郵登記服務，即表示你確認：已年滿 18 歲；明白免費諮詢並非正式輔導，亦不提供醫療診斷或獸醫第二意見；目前沒有傷害自己或他人的即時危險；並已閱讀及同意本網站的《服務說明與須知》及《收集個人資料聲明》。", "waitH": "找不到合適的時間？", "wait": "歡迎登記候補名單，寫下你方便的日子和時段。有合適的時間空出來時，我會以電郵聯絡你。", "waitCta": "電郵登記候補名單", "waitHref": "mailto:dr.heibelau.work@gmail.com?subject=%E5%80%99%E8%A3%9C%E5%90%8D%E5%96%AE%EF%BC%9A20%20%E5%88%86%E9%90%98%E5%85%8D%E8%B2%BB%E8%AB%AE%E8%A9%A2&body=%E5%A7%93%E5%90%8D%EF%BC%9A%0A%E9%9B%BB%E8%A9%B1%EF%BC%9A%0A%E6%96%B9%E4%BE%BF%E7%9A%84%E6%97%A5%E5%AD%90%EF%BC%9A%0A%E6%96%B9%E4%BE%BF%E7%9A%84%E6%99%82%E6%AE%B5%EF%BC%9A%0A", "lastH": "預約 20 分鐘免費諮詢", "cTitle": "預約服務", "steps": [{"v": "① 選擇日期和時間"}, {"v": "② 填寫姓名和電郵"}, {"v": "③ 收到確認電郵和 Google Meet 連結"}], "disclaimerH": "免費諮詢須知", "disclaimer": "免費諮詢旨在初步了解你的需要和介紹服務內容，並不構成正式輔導，亦不建立輔導關係，也不提供醫療診斷或獸醫第二意見。正式輔導須在你簽署服務同意書及保密聲明，並完成付款後才開始。如你正處於情緒危機，請致電「情緒通」18111 或前往就近急症室。", "flowH": "正式輔導流程", "flow": "免費諮詢 → 簽署服務同意書及保密聲明 → 付款並取得服務確認書 → 第一節輔導", "noticeLink": "閱讀服務說明與須知 →", "note": "如未能看到預約日曆，可按這裡開啟預約頁面。", "open": "開啟預約頁面"},
        notice: {
          eyebrow: "IMPORTANT NOTICE", title: "服務說明與須知",
          items: [
            {"h": "免費諮詢", "b": "免費諮詢旨在初步了解你的需要和介紹服務內容，並不構成正式輔導，亦不建立輔導關係，也不提供醫療診斷或獸醫第二意見。正式輔導須在你簽署服務同意書及保密聲明，並完成付款後才開始。如需改期或取消免費諮詢，請使用確認電郵內的連結。"},
            {"h": "收集個人資料聲明", "b": "你在預約或登記時提供的個人資料（例如姓名、電話、電郵及你分享的情況），只會用於聯絡你、安排及提供輔導服務。預約系統由 Calendly 及 Google 提供，資料會儲存在這些服務上。除法律要求外，我們不會把你的資料轉交其他第三方。你有權查閱及更正你的個人資料，請電郵 dr.heibelau.work@gmail.com。"},
            { h: "輔導服務的性質", b: "Dr. Heibe 提供的是情緒支持與陪伴，協助你理解獸醫已提供的醫療資訊、消化情緒、釐清想法。這不是醫療診斷，也不能取代獸醫的專業意見或獨立第二意見；如你正處於情緒危機或有傷害自己的念頭，請立即撥打「情緒通」18111，或前往就近急症室求助。是否接受輔導、何時開始或結束，決定權在你；個案內容可能在保密及匿名原則下接受專業督導討論，不會透露任何足以辨識你身份的資訊。" },
            { h: "保密與其限制", b: "除非你同意，輔導內容不會透露給第三方。以下情況為例外：你或第三方有立即、嚴重的傷害風險；懷疑兒童或其他易受傷害人士遭受虐待；法律要求必須揭露資料（例如法庭命令）。" },
            { h: "雙重角色與專業界線", b: "Dr. Heibe 同時具備獸醫與輔導員身份。如你的個案涉及她過去曾以獸醫身份直接診治的動物，會在提供輔導服務前主動告知，並與你討論是否適合繼續或轉介。" },
            { h: "取消與改期政策", b: "預約須於付款完成後正式確認。首次預約須先繳付該節費用的 50% 作為訂金，詳情會於免費諮詢時說明。如需更改或取消預約，請於預約時段最少 48 小時前通知，即可免費改期或全數退款；於 6 至 48 小時內取消，將收取該節費用的 50%；於 6 小時內取消或未出席，將收取該節全數費用。" }
          ]
        },
        res: {
          eyebrow: '文章與故事', title: '在預約之前，先讀一點', more: '前往隨筆手記 →',
          postsTitle: '衛教文章', postsMore: '查看全部 →', toolsTitle: '自我評估工具', toolNames: [ { v: '寵物生活質素評估' }, { v: '焦慮與情緒低落（GAD-7・PHQ-9）' }, { v: '寵物離世哀傷問卷（PBQ-C）' } ], otherTitle: '更多',
          posts: [
            { tag: '衛教文章', title: '寵物離世後，陪你認識哀傷', body: '可能的反應、哀傷的歷程、自助方法，以及甚麼時候要留意。', go: '閱讀文章', href: '/pet-loss-grief.html', tint: '#E3DCE6', img: '', hasImg: false, noImg: true },
            { tag: '衛教文章', title: '末期病患：如何陪自己走過「放手」的掙扎', body: '認識預期性哀傷，附生活質素評估工具。', go: '閱讀文章', href: '/letting-go.html', tint: '#DCE3E6', img: '', hasImg: false, noImg: true },
            { tag: '衛教文章', title: '輔導的作用：哀傷輔導可以怎樣幫助你', body: '了解輔導室裡實際發生的事，以及我的輔導手法如何陪你走過這段時刻。', go: '閱讀文章', href: '/counselling-approach.html', tint: '#E6E0D6', img: '', hasImg: false, noImg: true },
            { tag: '衛教文章', title: '焦慮與情緒低落：GAD-7與PHQ-9自我評估', body: '透過兩份自我評估問卷，初步了解你目前的焦慮與情緒狀態，並附上建議。', go: '閱讀文章', href: '/anxiety-depression-checkin.html', tint: '#DCE6E3', img: '', hasImg: false, noImg: true }
          ],
          tools: [
            { tag: '自我評估工具', title: '生活質素、焦慮情緒與寵物離世哀傷評估', body: '三個互動自我評估工具，幫助你初步了解自己或寵物目前的狀態。', go: '前往評估', href: '/resources.html#tools', tint: '#E6D6DC', img: '', hasImg: false, noImg: true }
          ],
          other: [
            { tag: '分享你的故事', title: '說說你與寵物的故事', body: '每一則投稿我都會親自閱讀，你可選擇是否公開。', go: '分享故事', href: '/blog', tint: '#EAD9C8', img: 'images/cover-share-story.jpg', hasImg: true, noImg: false },
            { tag: '獸醫身心健康', title: '給獸醫與醫護的職場身心文章', body: 'Burnout、困難對話、Mental Health Awareness。', go: '閱讀文章', href: '/vets', tint: '#D9DCCB', img: 'images/cover-vet-wellbeing.jpg', hasImg: true, noImg: false }
          ]
        },
        faq: { title: '常見問題', more: '還有疑問？', mail: '以電郵直接查詢 →' },
        faqs: [
          { q: '預約流程是怎樣的？', a: '① 預約免費諮詢：按本頁「預約服務」，在預約日曆直接選擇日期和時間。\n② 免費諮詢（20 分鐘，Google Meet）：了解你的需要和目前狀況。如諮詢後發現你的需要超出我能提供的服務範圍，我會盡力協助你轉介至其他合適的服務。\n③ 確認服務：確認輔導安排，並簽署服務同意書。\n④ 付款後取得服務確認書。\n⑤ 預約第一次輔導：每節 50 或 75 分鐘，按你的步伐進行，所有內容保密。' },
          { q: '我怎樣知道自己是否需要輔導？', a: '輔導不只是在「撐不住」時才需要。如果你發現自己有以下情況，都可以考慮找人談談：\n· 持續感到悲傷、內疚、憤怒或麻木\n· 睡眠、胃口、工作或人際關係受到影響\n· 反覆想著同一件事，例如毛孩離世前的決定或某個工作個案\n· 對工作失去熱情，下班後仍放不下\n· 覺得身邊的人不太明白你的感受\n如果不確定，也歡迎先預約 20 分鐘免費諮詢，我們可以先初步傾談，再一起決定是否適合。' },
          { q: '輔導和看獸醫有甚麼不同？', a: '輔導專注於你的情緒與想法，不涉及診斷或治療建議。我會陪你整理感受與顧慮，讓你更有力量與主診獸醫溝通。' },
          { q: '毛孩離開很久了，還適合尋求輔導嗎？', a: '哀傷沒有時間表。無論是數天還是數年，只要它仍影響你的生活，都值得被聆聽。' },
          { q: '我是獸醫／獸醫護士，同行身份會令我尷尬嗎？', a: '所有輔導內容均嚴格保密（法律規定的例外情況除外），我不會向任何人揭示你正在接受輔導、你的個人身分，以及輔導期間分享的私人內容。除非你願意，否則無需公開你所在診所和同事的真實姓名。在輔導空間內，我們的身分是輔導員（我）和客戶（你），輔導的內容及方式以你的最大利益為優先。正因為我了解這個行業，你不必花時間解釋工作背景，可以更快談到真正困擾你的事。' },
          { q: '輔導內容會保密嗎？', a: '會。除涉及人身安全等法律規定的例外情況外，所有內容均嚴格保密，並會在初次傾談時清楚說明及簽署保密聲明和服務同意書。' },
          { q: '輔導形式和收費是怎樣的？', a: '可選擇面談或網上視像，以粵語、國語或英語進行。收費：50 分鐘 HK$1,180；75 分鐘 HK$1,680（面談及網上收費相同）。首次輔導如以網上形式進行，可享半價優惠：50 分鐘 HK$590；75 分鐘 HK$840。機構方案請洽談報價。' },
          { q: '面談和網上視像輔導，應該怎樣選擇？', a: '兩種形式同樣保密，可按你的生活節奏和需要選擇：\n· 網上視像：適合時間緊湊、需要輪班，或想在熟悉環境（例如家中）傾談的人。請預備一個安靜、不會被打擾的私人空間及穩定的網絡。\n· 面談：適合希望暫時離開日常環境、專心面對面傾談的人。\n你可以隨時轉換形式，我們會在初次聯絡時一起決定最合適的安排。' }
        ],
        contact: {
          title: '慢慢來，我在這裡。', more: '閱讀更多', ask: '查詢', igH: '在 Instagram，繼續陪你', igB: '未準備好預約輔導也沒關係，可以先從這裡開始：', igList: [ { v: '可以收藏和分享的金句小卡' }, { v: '寵物哀傷和照顧者情緒的小練習' }, { v: '給獸醫同業的身心提醒' } ], igCta: '追蹤 Instagram',
          body: '輔導服務已開放登記。歡迎預約 20 分鐘免費諮詢，或以電郵查詢。',
          cta: '預約服務', mail: '電郵查詢', emailK: '電郵', blogK: '隨筆手記與衛教文章', blogV: '前往衛教資源 →',
          rows: [
            { k: 'Instagram / Threads', v: '@heibe.counsellingvet' }
          ],
          crisis: '如你或身邊的人有即時危險，請致電 999 或前往最近的急症室。24 小時精神健康支援熱線「情緒通」18111。'
        },
        foot: { home: '首頁', vets: '獸醫同業', blog: '衛教資源' }
      },
      en: {
        nav: { about: 'About', owners: 'Our services', vets: 'For vet professionals', blog: 'Blog', faq: 'FAQ', book: 'Our services', resources: 'Resources', assessment: 'Pet bereavement assessment', petLossZone: 'Pet Loss', caregiverZone: 'Caregiver Support' },
        hero: {
          eyebrow: 'PET BEREAVEMENT COUNSELLING · WELLBEING SUPPORT FOR VET TEAMS',
          l1: 'Caring for animals as\u00a0a\u00a0vet,', l2: 'understanding people as\u00a0a\u00a0counsellor',
          body: 'Whether you\'re grieving a pet, worn down by caring for one who is ill, or exhausted by the demands of veterinary work, this is a space to talk at your own pace, with no rush to be strong.',
          body2: 'I offer a warm, safe and non-judgemental space where you can explore your experiences at your own pace. Grief has no timetable, and there\'s no "right" way through it. Whether you\'re facing the loss of a pet, the tiredness of caring, or moments at work you can\'t put down, we\'ll make sense of your story together and slowly find a way to keep going, with love.',
          cta: 'Our services', cta2: 'About Dr. Heibe', ig: 'Find me on Instagram', igB: 'Everyday notes on pet grief, caregiver wellbeing and wellbeing in veterinary work.',
          launch: 'Counselling is now open. You\'re welcome to start with a free 20-minute consultation.',
          p1: 'I\'m a pet owner', p1d: 'Losing a pet, caring for an older or ill pet, or facing a hard decision',
          p2: 'I work in veterinary care', p2d: 'Support for vets, vet nurses and clinic teams'
        },
        about: {
          eyebrow: 'ABOUT DR. HEIBE',
          title: 'About Dr. Heibe',
          p1: 'I\'m Dr. Heibe, a registered veterinarian in Hong Kong (Lau Wing Chi, DVM) and a professionally trained counsellor.',
          p2: 'It\'s been almost ten years since my first dog died. The sadness and gratitude I still carry are where my path into veterinary medicine, and later counselling, began. I\'ve seen how heavily a pet\'s illness weighs on the people who love them. In the emergency room I\'ve stood beside families through sudden goodbyes and impossible decisions, and watched colleagues quietly absorb the strain of the job. Those moments are why I trained as a counsellor: to better support the people who love animals as much as I do.',
          p3: 'I know what it\'s like when a pet is unwell or nearing the end, and I bring professional counselling training to that understanding. I hope to offer owners and carers a space to make sense of what they feel, and to move through grief in their own time. Alongside pet owners and carers, I also work with adults facing anxiety, low mood, work stress, relationship difficulties or life transitions. Whatever brings you here, I hope we can take time together to make sense of how you feel and find your own strength again.',
          approachTitle: 'My approach',
          approach: [ { v: 'Respecting your choices', d: 'and the unique bond you share with your pet' }, { v: 'At your own pace', d: 'using the counselling approaches that suit you' }, { v: 'Understanding the struggle behind medical decisions', d: 'Informed by veterinary clinical experience, without giving a medical diagnosis or second opinion' }, { v: 'Referral to the right professional support when needed', d: 'If your needs go beyond this service, I\'ll help you find a referral' }, { v: 'Confidential', d: 'in line with the HKPCA Code of Ethics' } ],
          qualTitle: 'Qualifications',
          qual: [ { v: 'Member and Candidate for CCoun, The Hong Kong Professional Counselling Association' }, { v: 'Registered Counsellor, The Greater Bay Psychology & Counselling Association' }, { v: 'Certification in Fundamentals of Grief Counselling: Companioning Through Mourning and Restoration (Resilience For The Time)' }, { v: 'Certification in Grief Counselling in Art Therapy (St. James\' Settlement)' }, { v: 'Master of Social Sciences (Counselling), The University of Hong Kong' }, { v: 'Doctor of Veterinary Medicine (DVM); ISVPS Foundation Certificate in Emergency and Critical Care' }, { v: 'Registered Veterinarian, Hong Kong Veterinary Surgeons Board' } ],
          areaTitle: 'Areas of focus',
          areas: [ { g: 'Pet loss and caregiving' }, { v: 'Pet bereavement and grief' }, { v: 'Anticipatory grief' }, { v: 'End-of-life and medical decisions' }, { v: 'Caregiver stress' }, { g: 'Work and the veterinary profession' }, { v: 'Workplace stress and burnout' }, { v: 'Compassion fatigue' }, { v: 'Career and identity development' }, { g: 'Emotions and life' }, { v: 'Anxiety' }, { v: 'Low mood and depression' }, { v: 'Relationships and attachment' }, { v: 'Life transitions' }, { v: 'General mental health' } ],
          methodTitle: 'Counselling approaches',
          method: [ { v: 'Person-centred Approach' }, { v: 'Narrative Therapy' }, { v: 'Acceptance and Commitment Therapy (ACT)' }, { v: 'Emotionally Focused Therapy (EFT)' }, { v: 'Art-based and expressive techniques' } ],
          more: 'Full background and experience →',
          momentsLink: 'See event highlights →'
        },
        owners: {
          eyebrow: 'FOR PET OWNERS',
          title: 'Walking with you as you say goodbye',
          intro: 'Losing a pet, or caring for one through a long illness, can leave you drained, disheartened and lonelier than you expected. Others may not quite understand, but what you feel is real.',
          processLink: 'How it works →',
          moreLabel: 'More',
          moreLinks: [
            { title: 'Understand how counselling can help you', href: '/what-is-counselling.html' },
            { title: 'Browse more wellbeing resources', href: '#resources' },
            { title: 'FAQs about booking a session', href: '#faq' }
          ],
          items: [
            { n: 1, title: 'Pet bereavement counselling', sub: '寵物哀傷輔導', body: 'For the grief, guilt and longing that come before and after a pet dies, and for finding your way in life afterwards.' },
            { n: 2, title: 'Support for caregivers', sub: '照顧者情緒支援', body: 'For the stress, exhaustion and emotional ups and downs of looking after a chronically ill or ageing pet.' },
            { n: 3, title: 'Support groups and wellbeing activities', sub: '同路人小組和心理健康活動', body: 'Meet others who understand, keep each other company, and find healing together.' },
            { n: 4, title: 'Adult mental health counselling', sub: '成人心理健康輔導', body: 'A safe, confidential space to work through emotional difficulties, stress, relationships and life changes, including anxiety, low mood, overwhelming emotions, sleep problems, and pressure at work or school.' },
            { n: 5, title: 'Psychoeducation', sub: '心理教育', body: 'Learn about your emotions, about grief when a pet is ill or dies, and about ways to look after yourself.' }
          ],
          blogTitle: 'Psychoeducation articles', blogMore: 'View all →', blogPosts: [ { title: "After pet loss: understanding your grief", href: "/pet-loss-grief.html" }, { title: "Terminal illness: finding the strength to let go", href: "/letting-go.html" }, { title: "What counselling can do: how grief counselling helps", href: "/counselling-approach.html" } ],
          note: 'Check in with your own wellbeing →'
        },
        vets: {
          eyebrow: 'FOR VETERINARY PROFESSIONALS',
          title: 'Vets, you deserve care too',
          intro: 'Workplace stress, difficult conversations and emotional strain aren\'t yours to carry alone.',
          items: [
            { tag: 'ORGANISATIONS', title: 'Workshops & talks', body: 'Burnout awareness and prevention, clinical communication, managing workplace stress, and checking in with your own wellbeing.' },
            { tag: 'INDIVIDUAL', title: '1:1 counselling for vets & nurses', body: 'Confidential support for burnout, stress or personal concerns.' },
            { tag: 'REFERRAL', title: 'Referral partnership', body: 'A clear pathway for referring clients facing euthanasia or loss for emotional support.' },
            { tag: 'TEAMS', title: 'Team wellbeing activities', body: 'Mindfulness and group support sessions, built around your team.' }
          ],
          eap: 'Every package can be tailored to your clinic\'s size and needs. Get in touch for a quote.',
          cta: 'Explore partnership options →',
          blogTitle: 'Articles', blogMore: 'Read more →', blogPosts: [ { title: "Understanding burnout in the veterinary profession: it's not about being strong enough", href: "/vet-burnout.html" } ], blogShare: 'Share your thoughts and story →'
        },
        process: {
          eyebrow: 'HOW IT WORKS', cta: 'Our services',
          title: 'Three steps, at your own pace',
          steps: [
            { n: '01', title: 'Book', body: 'Start with a free 20-minute consultation, booked online at a time that suits you.' },
            { n: '02', title: 'First conversation', body: 'We talk through what you need and agree on the approach that suits you best.' },
            { n: '03', title: 'Ongoing support', body: 'We continue at your pace, in complete confidence.' }
          ],
          format: [ { v: 'In-person or online video' }, { v: '50- or 75-minute sessions' }, { v: 'Cantonese / Mandarin / English' } ]
        },
        booking: {"eyebrow": "OUR SERVICES", "title": "Find the support that suits you", "body": "You can start with a free 20-minute consultation to see whether individual counselling is right for you, or register for a group or workshop and I'll email you the dates and details of upcoming sessions.", "svc": [{"tag": "One-to-one", "title": "Individual counselling", "meta": "In person or by video · HK$1,180 / 50 min · HK$1,680 / 75 min", "body": "Pet bereavement, caregiver stress, feelings after medical decisions, and work stress for veterinary professionals.", "note": "*Your first online session can be booked at half price (HK$590 / 50 min, HK$840 / 75 min).", "cta": "Book a session", "href": "#consult"}, {"tag": "Group · 4–6 people", "title": "Narrative therapy group for pet bereavement", "meta": "In person · small group", "body": "Using narrative therapy, retell your story with your pet among people who understand, make sense of missing them, and find ways to stay connected.", "cta": "Register by email", "href": "mailto:dr.heibelau.work@gmail.com?subject=Registration%3A%20Narrative%20therapy%20group%20for%20pet%20bereavement&body=Name%3A%0APhone%3A%0AYour%20pet%27s%20name%20and%20species%3A%0APreferred%20days%20or%20times%3A%0A"}, {"tag": "Workshop · up to 15", "title": "Art workshop for caregivers", "meta": "In person · workshop", "body": "For those caring for an elderly or sick pet: set down some of the tiredness through art-making, and care for your own feelings.", "cta": "Register by email", "href": "mailto:dr.heibelau.work@gmail.com?subject=Registration%3A%20Art%20workshop%20for%20caregivers&body=Name%3A%0APhone%3A%0AThe%20pet%20you%27re%20caring%20for%20and%20their%20condition%3A%0APreferred%20days%20or%20times%3A%0A"}], "groupNote": "\"Register by email\" opens a new email. Add your details and send it. Once I receive it, I'll email you the dates and details of upcoming sessions so you can choose and sign up when it suits you.", "consentH": "By booking or registering, you agree", "consent": "By booking a free consultation or registering for a service by email, you confirm that you are 18 or over; you understand that the free consultation is not formal counselling and does not provide a medical diagnosis or a veterinary second opinion; you are not at immediate risk of harming yourself or others; and you have read and agree to the service notes and the personal information collection statement on this website.", "waitH": "Can't find a time that works?", "wait": "You're welcome to join the waiting list. Let me know the days and times that suit you, and I'll email you when a suitable slot opens up.", "waitCta": "Join the waiting list by email", "waitHref": "mailto:dr.heibelau.work@gmail.com?subject=Waiting%20list%3A%20free%2020-minute%20consultation&body=Name%3A%0APhone%3A%0APreferred%20days%3A%0APreferred%20times%3A%0A", "lastH": "Book a free 20-minute consultation", "cTitle": "Book a session", "steps": [{"v": "① Choose a date and time"}, {"v": "② Fill in your name and email"}, {"v": "③ Receive a confirmation email with a Google Meet link"}], "disclaimerH": "About the free consultation", "disclaimer": "The free consultation is a chance to understand your needs and introduce the service. It is not formal counselling, does not establish a counselling relationship, and does not provide a medical diagnosis or a veterinary second opinion. Formal counselling begins only after you have signed the service agreement and confidentiality statement and completed payment. If you are in emotional crisis, please call the 18111 Mental Health Support Hotline or go to your nearest A&E.", "flowH": "How formal counselling begins", "flow": "Free consultation → sign the service agreement and confidentiality statement → payment and service confirmation → first session", "noticeLink": "Read the service notes →", "note": "If the calendar doesn't load, you can open the booking page here.", "open": "Open booking page"},
        notice: {
          eyebrow: "IMPORTANT NOTICE", title: "About the service",
          items: [
            {"h": "Free consultation", "b": "The free consultation is a chance to understand your needs and introduce the service. It is not formal counselling, does not establish a counselling relationship, and does not provide a medical diagnosis or a veterinary second opinion. Formal counselling begins only after you have signed the service agreement and confidentiality statement and completed payment. To reschedule or cancel a free consultation, please use the link in your confirmation email."},
            {"h": "Personal information collection statement", "b": "The personal information you provide when booking or registering (such as your name, phone number, email and anything you share about your situation) is used only to contact you and to arrange and provide counselling services. Bookings are handled by Calendly and Google, and your information is stored on these services. Except where required by law, your information will not be passed to any other third party. You have the right to access and correct your personal information. Please email dr.heibelau.work@gmail.com."},
            { h: "Nature of the service", b: "Dr. Heibe offers emotional support and companionship: helping you make sense of the medical information your vet has already given you, process your emotions and clarify your thoughts. This is not a medical diagnosis, and it cannot replace your vet's professional advice or an independent second opinion. If you are in an emotional crisis or having thoughts of harming yourself, call the 24-hour Mental Health Support Hotline on 18111 now, or go to your nearest Accident & Emergency department. Whether to start, continue or end counselling is always your choice. Your case may be discussed in professional supervision, kept confidential and anonymised, with nothing that could identify you." },
            { h: "Confidentiality and its limits", b: "What you share in counselling stays private unless you agree otherwise. The exceptions are: an immediate, serious risk of harm to you or someone else; suspected abuse of a child or another vulnerable person; or when the law requires disclosure (for example, a court order)." },
            { h: "Dual roles and professional boundaries", b: "Dr. Heibe is both a vet and a counsellor. If your case involves an animal she has treated as a vet, she will tell you before counselling begins and talk with you about whether to continue or be referred elsewhere." },
            { h: "Cancellation and rescheduling", b: "Bookings are confirmed once payment is received. A 50% deposit is required for the first session; details are explained during the free consultation. To reschedule or cancel, please give at least 48 hours' notice for a free reschedule or a full refund. Cancellations made 6 to 48 hours before the session are charged 50% of the fee; cancellations within 6 hours, or not attending, are charged the full fee." }
          ]
        },
        res: {
          eyebrow: 'ARTICLES & STORIES', title: 'A little reading before you book', more: 'Go to essays →',
          postsTitle: 'Articles', postsMore: 'View all →', toolsTitle: 'Self-assessment tools', toolNames: [ { v: 'Pet quality of life' }, { v: 'Anxiety & low mood (GAD-7 · PHQ-9)' }, { v: 'Pet bereavement (PBQ-C)' } ], otherTitle: 'More',
          posts: [
            { tag: 'Article', title: 'After pet loss: understanding your grief', body: 'Possible reactions, the grieving process, self-help, and when to seek support.', go: 'Read', href: '/pet-loss-grief.html', tint: '#E3DCE6', img: '', hasImg: false, noImg: true },
            { tag: 'Article', title: 'Terminal illness: finding the strength to let go', body: 'Understanding anticipatory grief, with a quality-of-life assessment tool.', go: 'Read', href: '/letting-go.html', tint: '#DCE3E6', img: '', hasImg: false, noImg: true },
            { tag: 'Article', title: 'What counselling can do: how grief counselling helps', body: 'What actually happens in the counselling room, and how my approach can support you.', go: 'Read', href: '/counselling-approach.html', tint: '#E6E0D6', img: '', hasImg: false, noImg: true },
            { tag: 'Article', title: 'Anxiety and low mood: GAD-7 and PHQ-9 self-assessment', body: 'Two widely used questionnaires to help you understand your current state, with guidance based on your results.', go: 'Read', href: '/anxiety-depression-checkin.html', tint: '#DCE6E3', img: '', hasImg: false, noImg: true }
          ],
          tools: [
            { tag: 'Self-assessment', title: 'Quality of life, anxiety/mood, and pet bereavement tools', body: 'Three interactive self-assessment tools to help you understand your own, or your pet\'s, current state.', go: 'Take a look', href: '/resources.html#tools', tint: '#E6D6DC', img: '', hasImg: false, noImg: true }
          ],
          other: [
            { tag: 'Share your story', title: 'Tell me about you and your pet', body: 'I read every story myself, and you decide whether it\'s shared.', go: 'Share', href: '/blog', tint: '#EAD9C8', img: 'images/cover-share-story.jpg', hasImg: true, noImg: false },
            { tag: 'Vet wellbeing', title: 'Articles for vets and vet nurses', body: 'Burnout, difficult conversations, mental health awareness.', go: 'Read', href: '/vets', tint: '#D9DCCB', img: 'images/cover-vet-wellbeing.jpg', hasImg: true, noImg: false }
          ]
        },
        faq: { title: 'Frequently asked questions', more: 'Still have questions?', mail: 'Email me directly →' },
        faqs: [
          { q: 'How does booking work?', a: '① Book a free consultation: tap “Book a session” on this page and pick a date and time in the booking calendar.\n② Free consultation (20 minutes, Google Meet): we talk about your needs and current situation. If it turns out your needs are beyond what I can offer, I\'ll do my best to help you find other suitable services.\n③ Confirm the service: we agree on the arrangements and you sign the service consent form.\n④ Pay and receive your service confirmation.\n⑤ Book your first session: 50 or 75 minutes, at your own pace, in complete confidence.' },
          { q: 'How do I know if I need counselling?', a: 'Counselling isn\'t only for when you can no longer cope. It may be worth talking to someone if you notice:\n· Ongoing sadness, guilt, anger or numbness\n· Changes in your sleep, appetite, work or relationships\n· Going over the same thing again and again, such as a decision before your pet died or a case at work\n· Losing your passion for work, or being unable to switch off after a shift\n· Feeling that the people around you don\'t quite understand\nNot sure? You\'re welcome to book a free 20-minute consultation first. We can have a short chat and decide together whether counselling is right for you.' },
          { q: 'How is counselling different from seeing a vet?', a: 'Counselling focuses on your feelings and thoughts; it doesn\'t involve diagnosis or treatment advice. I can help you sort through what you\'re feeling, so you can talk with your vet more clearly.' },
          { q: 'My pet passed away a long time ago. Is counselling still for me?', a: 'Grief has no timetable. Whether it has been days or years, if it still affects your life, it deserves to be heard.' },
          { q: 'I\'m a vet or vet nurse. Will it feel awkward to see someone from the same field?', a: 'Everything is strictly confidential (apart from legally required exceptions). I will never tell anyone that you are in counselling, who you are, or anything personal you share in our sessions. Unless you choose to, you never need to name your clinic or colleagues. In our sessions, I am your counsellor and you are my client, and everything we do is guided by your best interests. Because I know the industry, you won\'t need to explain how it works, so we can get to what\'s really troubling you sooner.' },
          { q: 'Is what I share confidential?', a: 'Yes. Apart from legally required exceptions such as risk to safety, everything is kept strictly confidential. I explain this clearly in our first conversation, and we sign a confidentiality statement and a service consent form.' },
          { q: 'What is the format, and how much does it cost?', a: 'Sessions are in person or by video, in Cantonese, Mandarin or English. Fees: HK$1,180 for 50 minutes; HK$1,680 for 75 minutes (the same for in-person and online sessions). If your first session is online, it is half price: HK$590 for 50 minutes, or HK$840 for 75 minutes. Organisations are welcome to ask for a quote.' },
          { q: 'Should I choose in-person or online counselling?', a: 'Both are equally confidential. Choose whichever fits your life and needs:\n· Online video: good if your schedule is tight, you work shifts, or you\'d rather talk somewhere familiar such as home. Please find a quiet, private space where you won\'t be interrupted, with a stable internet connection.\n· In person: good if you\'d like to step away from your everyday surroundings and talk face to face.\nYou can switch between formats at any time; we\'ll decide on the best arrangement together when we first talk.' }
        ],
        contact: {
          title: 'Take your time. I\'m here.', more: 'Read more', ask: 'Enquire', igH: 'Still here for you on Instagram', igB: 'Not ready to book counselling? That\'s okay. You can start here:', igList: [ { v: 'Quote cards to save and share' }, { v: 'Small practices for pet grief and caregiver wellbeing' }, { v: 'Wellbeing reminders for veterinary professionals' } ], igCta: 'Follow on Instagram',
          body: 'Counselling is now open. Book a free 20-minute consultation, or get in touch by email.',
          cta: 'Our services', mail: 'Email me', emailK: 'Email', blogK: 'Essays & articles', blogV: 'Go to Resources →',
          rows: [
            { k: 'Instagram / Threads', v: '@heibe.counsellingvet' }
          ],
          crisis: 'If you or someone close to you is in immediate danger, call 999 or go to the nearest emergency room. For 24-hour support, call the Mental Health Support Hotline on 18111.'
        },
        foot: { home: 'Home', vets: 'Vet professionals', blog: 'Resources' }
      }
    };

/* ============================================================
 * 獸醫同業頁 Vets page (vets.html)
 * ============================================================ */
window.CONTENT.vets = {
      zh: {
        sub: '獸醫身心支援',
        nav: { home: '首頁', owners: '寵物主人', about: '關於', services: '合作方案', articles: '職場身心文章', blog: '隨筆手記', contact: '洽詢合作' },
        hero: {
          eyebrow: '獸醫 × 心理輔導 · 給獸醫與診所',
          title: '獸醫，你也值得被好好照顧',
          sub: '職場壓力、高強度溝通與情緒負荷，不該只靠自己撐過去。',
          cta: '洽詢合作方案', cta2: '了解服務內容'
        },
        about: {
          title: '關於 Dr. Heibe',
          p1: 'Dr. Heibe 是香港註冊獸醫，畢業於國立臺灣大學獸醫學系，同時持有香港大學社會科學碩士（輔導學）學位，現為大灣區心理及輔導協會（GBPCA）註冊輔導員，以及香港專業輔導協會（HKPCA）會員及候選認證輔導員。',
          p2: '她在急重症動物醫院第一線工作，讓她深刻了解獸醫與護理團隊每天要承受的壓力、疲憊與說不出口的情緒。在臨床實習期間，她加入 MARS Veterinary Health 為內部員工提供輔導服務，並在社區中心設計及提供具私隱性的個人輔導服務。',
          p3: '獸醫因著工作的性質，常態性地把自己的需求放在病患和工作之後。她相信，每一個人都值得被好好理解和重視；只有真正懂得獸醫這份工作的重量，才知道如何陪你把說不清楚的感受梳理清楚，陪你走過職業裡最難的部分。',
          expTitle: '輔導經驗',
          exp: [ { title: 'HKU Counselling Unit 實習輔導員', org: '' }, { title: '寵物離世敘事治療小組策劃及活動帶領人', org: '' }, { title: 'MARS Veterinary Health 實習輔導員', org: '' }, { title: '獸醫團隊身心健康講座及工作坊', org: '' }, { title: '機構社區中心個別輔導', org: '' }, { title: '個人情緒輔導服務', org: '' } ],
          essaysLink: '閱讀我的隨筆手記 →',
          talksLabel: '曾受邀分享主題',
          momentsLabel: '活動花絮',
          momentsHint: '← 左右滑動查看更多 →',
          moments: [
            { src: 'images/moment-hku-lecture.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: '香港大學 SOWK 2126A Lecture：Animal-Related Grief and Bereavement' },
            { src: 'images/moment-taiwo-talk.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: '賽馬會太和婦女中心：寵物離世講座' },
            { src: 'images/moment-petloss-group-works.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: center 45%; display: block; background: #DCD2BF;', caption: '寵物離世同路人小組：參加者的分享與創作' },
            { src: 'images/moment-talk-slide.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #FFFFFF;', caption: '寵物離世講座簡報：促成「好的告別」· 善後安排' },
            { src: 'images/moment-peticare.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: 'The Peticare Medical Group：獸醫身心健康系列講座' },
            { src: 'images/moment-candle-poster.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #B7A08E;', caption: '蠟燭製作與心理健康支援工作坊' },
            { src: 'images/moment-candle-photo.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: '工作坊花絮：參加者親手製作的蠟燭' },
            { src: 'images/moment-vsh-emotional-labor.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #FFF5EA;', caption: 'Veterinary Specialty Hospital：Emotional Labor in Veterinary Medicine 講座' },
            { src: 'images/moment-petloss-group.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #EDE6DF;', caption: '「道別·道謝·道愛」喪寵同行小組：敘事治療、故事分享、同路人交流、紀念儀式' },
            { src: 'images/moment-taiwo-counselling.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #EFE3DA;', caption: '香港婦女中心協會賽馬會太和中心：【心靈同路人】情緒輔導服務（已完結）' },
            { src: 'images/moment-peer-support-group.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #F7EBD1;', caption: '獸醫同業朋輩支援小組：哀傷與失落、同理心疲勞、壓力管理、自我關懷、靜觀' }
          ]
        },
        services: {
          title: '提供診所與機構的合作方案',
          intro: '以下方案可依貴機構規模與需求客製，歡迎聯繫討論詳情與報價。',
          quote: '洽談報價',
          items: [
            { tag: '機構', title: '機構身心工作坊／講座', body: '主題可包括職業倦怠的認識與預防、臨床有效溝通、職場壓力調適、身心健康自我覺察等，依團隊需求設計。' },
            { tag: '個人', title: '獸醫／醫護一對一輔導', body: '給個別獸醫、護士的一對一情緒支援與陪伴，處理職業倦怠、壓力或個人議題。' },
            { tag: '轉介', title: '正式轉介合作方案', body: '與診所建立正式轉介流程，讓有需要的寵物主人（例如面對安樂死、離世）可被轉介予 Dr. Heibe。' },
            { tag: '團隊', title: '團隊身心健康活動', body: '正念紓壓、團體支持活動等，依團隊人數與時間彈性安排。' }
          ]
        },
        articlesTitle: '給獸醫與醫護的職場身心文章',
        articlesHint: '點擊標題可展開閱讀全文。',
        open: '收合', closed: '閱讀全文',
        articles: [
          { title: '認識獸醫行業的 Burnout：不是你不夠堅強',
            p1: '高強度的工作節奏、情緒勞動、面對生死的日常，讓 Burnout 在獸醫行業中相當普遍，這不是個人意志力的問題，而是長期處於高壓環境下，身心會出現的正常反應。',
            p2: '常見徵兆包括：對工作逐漸失去熱情、容易疲憊或情緒麻木、對病例或同事感到不耐煩、睡眠與食慾改變。留意這些訊號，是照顧自己的第一步，也是團隊可以一起建立的文化，而不是等到撐不住才處理。', href: '' },
          { title: '壞消息之外：與主人溝通中，你也需要被理解',
            p1: '傳遞壞消息、面對主人的情緒反應、在有限時間內做出清楚解釋，這些溝通時刻，對獸醫來說同樣耗費心力。很多時候，我們習慣把焦點放在「怎麼說對主人比較好」，卻很少談「說完之後，你自己好嗎」。',
            p2: '學習溝通技巧很重要，但同樣重要的是：允許自己在困難對話之後，也需要一點時間消化情緒，而不是立刻接著下一個病例。', href: '' },
          { title: '職場壓力調適與 Mental Health Awareness：從覺察開始',
            p1: 'Mental Health Awareness 不是等到出現嚴重狀況才談，而是在日常工作中，建立對自己與同事身心狀態的基本覺察，留意壓力累積的訊號，也願意在同行之間坦誠地說「我最近有點吃力」。',
            p2: '團隊層級的支持（例如定期的身心健康活動、開放討論壓力的空間）與個人層級的求助（一對一輔導），可以互相補足，讓照顧彼此不再只是口號。', href: '' },
          { title: '自我評估工具',
            p1: '如果你想初步了解自己目前的焦慮、情緒狀態，或寵物離世後的哀傷程度，可以使用本網站的自我評估工具，獲得初步分數和參考建議。',
            p2: '這些工具僅供自我了解之用，不能取代專業人士的正式評估。', href: '/resources.html#tools' }
        ],
        blogTitle: '隨筆手記：寫給獸醫同業', blogMore: '看更多 →', blogPosts: [ { title: "下班後帶回家的那些個案", excerpt: "那份不安，其實是職業道德在說話。" }, { title: "寫給我身邊的護士們", excerpt: "倦怠不是個人的失敗。" } ],
        crisis: '如果你正處於情緒危機，或有傷害自己的念頭，請立即致電「情緒通」18111 精神健康支援熱線（24 小時），或前往就近急症室求助。',
        contact: {
          title: '洽詢合作',
          body: '按下方按鈕會開啟一封已填好格式的電郵，填上診所／機構名稱、聯絡人、有興趣的方案等資料後寄出即可，我們會盡快回覆討論細節與報價。',
          gmail: '用 Gmail 網頁版寄出', app: '開啟郵件程式', or: '或直接寄到', include: '電郵內需包括',
          fields: [ { v: '診所／機構名稱' }, { v: '聯絡人姓名' }, { v: '職稱／角色' }, { v: '聯絡方式（Email／電話）' }, { v: '有興趣的方案' }, { v: '補充說明（團隊人數、時間、預算）' } ],
          subject: '機構合作洽詢：',
          lines: ['診所／機構名稱：', '聯絡人姓名：', '職稱／角色：', '聯絡方式（Email／電話）：', '有興趣的方案（工作坊／講座、一對一輔導、轉介合作、團隊活動、未確定）：', '補充說明（團隊人數、預計時間、預算範圍）：']
        },
        picsOpenLabel: '收合個人資料收集聲明 ▲', picsClosedLabel: '個人資料收集及使用聲明（請詳閱）▼',
        pics: [
          { k: '收集目的：', v: '你提供的資料僅用於處理及回覆你的合作／講座／轉介洽詢。' },
          { k: '資料轉交：', v: '資料只會直接寄送到 Dr. Heibe 本人的電郵信箱，不經第三方系統或資料庫儲存，亦不會轉交予任何其他人士或機構。' },
          { k: '自願提供：', v: '聯絡人姓名及聯絡方式為回覆洽詢所必需；如未能提供，我們將無法與你聯繫。' },
          { k: '查閱及更正：', v: '你有權要求查閱或更正我們所持有關於你的個人資料，請電郵至 dr.heibelau.work@gmail.com。本聲明遵守香港《個人資料（私隱）條例》（第486章）。' }
        ],
        slogan: '用獸醫的角度照顧動物，用輔導的視角理解人',
        footTag: '與同行一起，把彼此照顧好',
        talkOrgs: { taiwo: '賽馬會太和婦女中心', hku: '香港大學', hrTitle: 'Human-and-Animal Relation 講座：Pet Bereavement' }
      },
      en: {
        sub: 'Wellbeing support for vets',
        nav: { home: 'Home', owners: 'Pet owners', about: 'About', services: 'Partnerships', articles: 'Articles', blog: 'Blog', contact: 'Enquire' },
        hero: {
          eyebrow: 'VETERINARY × COUNSELLING · FOR VETS AND CLINICS',
          title: 'Vets, you deserve care too',
          sub: 'Workplace stress, difficult conversations and emotional strain aren\'t yours to carry alone.',
          cta: 'Enquire about partnerships', cta2: 'Explore services'
        },
        about: {
          title: 'About Dr. Heibe',
          p1: 'Dr. Heibe is a registered veterinarian in Hong Kong. She graduated from the School of Veterinary Medicine at National Taiwan University and holds a Master of Social Sciences (Counselling) from the University of Hong Kong. She is a Registered Counsellor with The Greater Bay Psychology & Counselling Association, and a Member and Candidate for Certified Counsellor (CCoun) with The Hong Kong Professional Counselling Association.',
          p2: 'Years on the front line of emergency and critical care have given her a deep understanding of the stress, exhaustion and unspoken emotions that vets and nurses carry every day. During her clinical practicum she provided counselling for staff at MARS Veterinary Health, and designed and delivered confidential one-to-one counselling at a community centre.',
          p3: 'Vets routinely put their own needs behind their patients and their work. She believes everyone deserves to be truly understood and valued, and that it takes someone who knows the weight of veterinary work to help you untangle feelings that are hard to put into words and walk beside you through the hardest parts of the profession.',
          expTitle: 'Counselling experience',
          exp: [ { title: 'HKU Counselling Unit – Trainee counsellor', org: '' }, { title: 'Planner and facilitator, narrative therapy groups for pet loss', org: '' }, { title: 'MARS Veterinary Health – Trainee counsellor', org: '' }, { title: 'Wellbeing talks and workshops for veterinary teams', org: '' }, { title: 'Individual counselling at community centres', org: '' }, { title: 'Individual emotional counselling', org: '' } ],
          essaysLink: 'Read my essays →',
          talksLabel: 'Invited talks',
          momentsLabel: 'Event highlights',
          momentsHint: '← Swipe for more →',
          moments: [
            { src: 'images/moment-hku-lecture.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: 'The University of Hong Kong · SOWK 2126A Lecture: Animal-Related Grief and Bereavement' },
            { src: 'images/moment-taiwo-talk.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: 'Jockey Club Tai Wo Centre · Pet Bereavement Talk' },
            { src: 'images/moment-petloss-group-works.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: center 45%; display: block; background: #DCD2BF;', caption: 'Pet bereavement peer support group: participants\' reflections and creations' },
            { src: 'images/moment-talk-slide.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #FFFFFF;', caption: 'Pet bereavement talk slide: facilitating a “good goodbye” · aftercare' },
            { src: 'images/moment-peticare.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: 'The Peticare Medical Group · Veterinary Mental Health Series' },
            { src: 'images/moment-candle-poster.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #B7A08E;', caption: 'Candle-making & Mental Health Support Workshop' },
            { src: 'images/moment-candle-photo.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #DCD2BF;', caption: 'Workshop moment: candles made by participants' },
            { src: 'images/moment-vsh-emotional-labor.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #FFF5EA;', caption: 'Veterinary Specialty Hospital · Emotional Labor in Veterinary Medicine' },
            { src: 'images/moment-petloss-group.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #EDE6DF;', caption: '“Goodbye · Thank you · I love you” pet bereavement support group: narrative therapy, story sharing, peer connection, memorial ritual' },
            { src: 'images/moment-taiwo-counselling.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #EFE3DA;', caption: 'Hong Kong Federation of Women\'s Centres, Jockey Club Tai Wo Centre · Emotional counselling service (completed)' },
            { src: 'images/moment-peer-support-group.jpg', imgStyle: 'width: 100%; aspect-ratio: 4 / 3; object-fit: contain; display: block; background: #F7EBD1;', caption: 'Peer Support Group for Veterinary Professionals: grief, compassion fatigue, stress, self-compassion, mindfulness' }
          ]
        },
        services: {
          title: 'Partnerships for clinics and organisations',
          intro: 'Every package can be tailored to your organisation\'s size and needs. Get in touch to talk through details and pricing.',
          quote: 'Quote on request',
          items: [
            { tag: 'ORGANISATIONS', title: 'Wellbeing workshops & talks', body: 'Topics include burnout awareness and prevention, clinical communication, managing workplace stress and building awareness of your own wellbeing, all designed around your team.' },
            { tag: 'INDIVIDUAL', title: '1:1 counselling for vets & nurses', body: 'Confidential one-to-one support for vets and nurses facing burnout, stress or personal difficulties.' },
            { tag: 'REFERRAL', title: 'Formal referral partnership', body: 'A formal pathway for referring clients who need support, for example around euthanasia or loss, to Dr. Heibe.' },
            { tag: 'TEAMS', title: 'Team wellbeing activities', body: 'Mindfulness, stress relief and group support activities, arranged flexibly around your team\'s size and schedule.' }
          ]
        },
        articlesTitle: 'Wellbeing articles for vets and vet nurses',
        articlesHint: 'Tap a title to read the full article.',
        open: 'Close', closed: 'Read more',
        articles: [
          { title: 'Burnout in veterinary work: it\'s not about being strong enough',
            p1: 'A relentless pace, emotional labour and daily encounters with life and death make burnout common in veterinary work. It isn\'t a failure of willpower; it\'s how body and mind naturally respond to prolonged pressure.',
            p2: 'Common signs include losing enthusiasm for work, feeling drained or emotionally numb, growing impatient with cases or colleagues, and changes in sleep and appetite. Noticing these signals is the first step in caring for yourself, and something teams can build into their culture rather than waiting until someone reaches breaking point.', href: '' },
          { title: 'Beyond breaking bad news: you deserve to be understood too',
            p1: 'Breaking bad news, meeting clients\' emotional reactions and explaining things clearly under time pressure all take their toll. We often focus on how best to say it for the client, but rarely ask: how are you after saying it?',
            p2: 'Communication skills matter, but so does giving yourself time to process a difficult conversation before moving straight on to the next case.', href: '' },
          { title: 'Workplace stress and mental health awareness: it starts with noticing',
            p1: 'Mental health awareness isn\'t only for when things become serious. It means paying everyday attention to how you and your colleagues are doing: noticing when stress builds, and feeling able to tell a colleague honestly, “I\'ve been struggling a bit lately.”',
            p2: 'Team support (regular wellbeing activities, space to talk openly about stress) and individual help (one-to-one counselling) work best together, so that looking after one another becomes more than a slogan.', href: '' },
          { title: 'Self-assessment tool',
            p1: 'If you would like a first look at your current anxiety, mood, or grief after losing a pet, you can use the self-assessment tools on this site for an initial score and reference guidance.',
            p2: 'These tools are for self-understanding only and cannot replace a formal assessment by a professional.', href: '/resources.html#tools' }
        ],
        blogTitle: 'From the blog: for vet professionals', blogMore: 'Read more →', blogPosts: [ { title: "The cases we take home", excerpt: "That unease is really our professional ethics speaking." }, { title: "To the nurses beside me", excerpt: "Burnout is not a personal failure." } ],
        crisis: 'If you are in an emotional crisis or having thoughts of harming yourself, please call the 24-hour Mental Health Support Hotline on 18111 immediately, or go to the nearest emergency room.',
        contact: {
          title: 'Partnership enquiry',
          body: 'The buttons below open a ready-to-fill email. Add your clinic or organisation, a contact person and the package you\'re interested in, then send. We\'ll be in touch soon to discuss details and pricing.',
          gmail: 'Send with Gmail', app: 'Open email app', or: 'Or email directly:', include: 'Please include',
          fields: [ { v: 'Clinic / organisation name' }, { v: 'Contact person' }, { v: 'Job title / role' }, { v: 'Email or phone' }, { v: 'Package of interest' }, { v: 'Notes (team size, timing, budget)' } ],
          subject: 'Partnership enquiry: ',
          lines: ['Clinic / organisation name:', 'Contact person:', 'Job title / role:', 'Email or phone:', 'Package of interest (workshop/talk, 1:1 counselling, referral partnership, team activities, not sure yet):', 'Notes (team size, timing, budget):']
        },
        picsOpenLabel: 'Hide Personal Information Collection Statement ▲', picsClosedLabel: 'Personal Information Collection Statement ▼',
        pics: [
          { k: 'Purpose: ', v: 'The information you provide is used only to handle and reply to your partnership, talk or referral enquiry.' },
          { k: 'Transfer: ', v: 'Your information is sent directly to Dr. Heibe\'s own email inbox. It is not stored in any third-party system or database and is not passed to any other person or organisation.' },
          { k: 'Voluntary: ', v: 'A contact name and contact details are needed to reply; without them we cannot get back to you.' },
          { k: 'Access and correction: ', v: 'You may request access to or correction of your personal data by emailing dr.heibelau.work@gmail.com. This statement follows the Hong Kong Personal Data (Privacy) Ordinance (Cap. 486).' }
        ],
        slogan: 'Caring for animals as a vet, understanding people as a counsellor',
        footTag: 'Looking after one another, together',
        talkOrgs: { taiwo: 'Jockey Club Tai Wo Centre, Hong Kong Federation of Women\'s Centres', hku: 'The University of Hong Kong', hrTitle: 'Human-and-Animal Relation Talk: Pet Bereavement' }
      }
    };

/* ============================================================
 * 隨筆手記 Blog page (blog.html)
 * ============================================================ */
window.CONTENT.essays = {
  "zh": {
    "sub": "隨筆手記",
    "nav": {
      "home": "首頁",
      "owners": "寵物主人",
      "vets": "獸醫同業",
      "wall": "寵物牆",
      "book": "預約服務"
    },
    "hero": {
      "eyebrow": "隨筆 · Blog",
      "title": "一些想法，一些故事",
      "sub": "這裡記錄我在獸醫與輔導這條路上的感想與故事，寫給願意停下來讀一讀的你。",
      "tag": ""
    },
    "postsTitle": "最新文章",
    "ownersPostsTitle": "寫給寵物主人",
    "vetsPostsTitle": "寫給獸醫同業",
    "readMore": "閱讀全文",
    "collapse": "收合",
    "sourceLabel": "資料來源：",
    "sourceLink": "閱讀原文",
    "posts": [
      {
        "group": "owners",
        "tag": "寵物主人",
        "date": "2026年10月",
        "title": "那份傷心，不需要道歉",
        "excerpt": "寵物離世的傷心，從來都不是「反應太大」。",
        "paras": [
          "輔導室裡見過一位來訪者，坐下來第一句就是道歉：「我知道這個反應很誇張，牠其實只是一隻貓。」牠陪伴她十四年，從大學宿舍到現在。可是說這句話的時候，她低著頭，好像自己做錯了甚麼。",
          "心理學裡有個詞叫「被剝奪的哀傷」（disenfranchised grief），由學者 Kenneth Doka 提出，指那些不被社會公開承認、不被允許公開哀悼的失去。寵物離世很多時候就是這樣，身邊人可能會說「別想太多了」、「再養一隻就好了」，令本來已經很沉重的傷心，變得更加孤單。2026年愛爾蘭 Maynooth University 一項發表於 PLOS One 的研究，訪問了975位曾經歷至親離世的成年人，發現當中7.5%曾喪失寵物的人，哀傷反應已經達到「延長哀傷障礙」（prolonged grief disorder）的臨床程度，與失去摯友（7.8%）、祖父母（8.3%）、兄弟姊妹（8.9%）的比率非常接近。更有21%的受訪者，表示寵物離世是他們人生中最難過的一次喪親經歷。",
          "我想對那位來訪者說（也想對每一個曾經為寵物離世而落淚、又忍住不好意思說出口的你說）：你的傷心，不需要向任何人解釋，也不用道歉。十四年的陪伴是真實的，你的傷心也是真實的。你不是反應過大，你只是愛得很深。"
        ]
      },
      {
        "group": "owners",
        "tag": "寵物主人",
        "date": "2026年10月",
        "title": "那些深夜裡的照顧者",
        "excerpt": "你的累，是愛留下的痕跡，不是愛的反面。",
        "paras": [
          "在急症室值夜班時，半夜的候診區常常坐著一些很安靜的人。他們不是第一次來，手上拿著藥袋，熟練地說出毛孩的病歷和用藥。我總會留意他們的眼睛。",
          "以前做獸醫時，我的注意力大多放在病床上的那隻動物。讀輔導之後，我開始看見站在病床旁邊的人。他們很少談自己，好像說一句「我好累」，就等於承認自己愛得不夠。",
          "我想對這些照顧者說：你的累，是愛留下的痕跡，不是愛的反面。如果某一晚你只想坐下來，甚麼都不做，那也沒關係。"
        ]
      },
      {
        "group": "owners",
        "tag": "寵物主人",
        "date": "2026年10月",
        "title": "關於「放手」這個詞",
        "excerpt": "很多主人不是放手，而是用另一種方式繼續握著。",
        "paras": [
          "我做過很多次安樂死。每一次，主人在簽名前都會停頓一下，那幾秒很長。有時候會有人問我：「醫生，如果係你，你會點做？」我明白，他們其實是在問：「我這樣做，是不是對的？」",
          "後來在輔導室裡，我聽到另一個版本的故事：決定之後的幾個月、甚至幾年，那個問題仍然在心裡迴響。而就算毛孩是自然離世，很多主人一樣會內疚，會想如果早一點發現、如果多陪一晚。",
          "我慢慢覺得，「放手」這個詞不太準確。很多主人不是放手，而是用另一種方式繼續握著：握著回憶、握著問題、握著那份愛。也許療癒不是停止發問，而是有一天，可以溫柔地回答自己。"
        ]
      },
      {
        "group": "owners",
        "tag": "寵物主人",
        "date": "2026年10月",
        "title": "還在身邊，卻已經開始想念",
        "excerpt": "有一種哀傷，是在失去之前就開始的。",
        "paras": [
          "有一種哀傷，是在失去之前就開始的。毛孩還在身邊，會吃飯、會撒嬌，可是你看著牠的時候，心裡已經在預習告別。",
          "很多主人跟我說，他們不敢在牠面前哭，怕牠感受到；也不敢跟別人說，怕被說「牠還在啊，別想太多」。於是這份哀傷，變得很孤單。",
          "我想說，提早出現的哀傷，不代表你放棄了牠。那只是愛提早開始學習告別。在這段日子裡，你可以哭，也可以笑；可以照顧牠，也可以照顧那個正在不捨的自己。"
        ]
      },
      {
        "group": "owners",
        "tag": "寵物主人",
        "date": "2026年10月",
        "title": "診症室裡緊張的你",
        "excerpt": "你的緊張很正常，因為你在乎。",
        "paras": [
          "在診症室裡，我常常見到比毛孩更緊張的主人：抱得很緊、說話很快、一直問「牠會不會痛」。有些人會向我道歉：「對不起，我太緊張了。」",
          "以前我會想，該怎樣讓主人冷靜下來。現在我更想說：你的緊張很正常，因為你在乎。",
          "下次如果你在候診室心跳加速，深呼吸一下，有我們一起努力，你做得很好了。"
        ]
      },
      {
        "group": "vets",
        "tag": "獸醫同業",
        "date": "2026年10月",
        "title": "下班後帶回家的那些個案",
        "excerpt": "那份不安，其實是職業道德在說話。",
        "paras": [
          "有些個案，下班換了衫、坐上車，還是會跟著你回家。不一定是最嚴重的那一個，而是那個「其實可以救，但最後沒有」的。",
          "剛入行時，我以為那份沉重是因為自己不夠堅強，要學會「放下」。後來讀到「道德困擾」這個概念，我才明白：那是因為我知道對動物最好的是甚麼，卻因為費用、主人的決定或者制度，沒辦法做到。那份不安，其實是職業道德在說話。",
          "我不再要求自己「不要想」。我開始允許自己承認：這件事令我難過。有時候，承認本身已經是一種照顧。"
        ]
      },
      {
        "group": "vets",
        "tag": "獸醫同業",
        "date": "2026年10月",
        "title": "寫給我身邊的護士們",
        "excerpt": "倦怠不是個人的失敗。",
        "paras": [
          "在急症室，我最依賴的人是護士。凌晨病房一下子來了三個急症，是她們先把靜脈導管放好、把氧氣接上，記得每一隻動物下一次吃藥的時間。",
          "我也見過很多很好的護士離開這個行業。不是因為不愛動物，而是因為太累、太少被看見。每次聽到「其實我好鍾意呢份工，但我撐唔落去」，我都很心痛。",
          "倦怠不是個人的失敗。我希望我們這一行可以少一點「辛苦是正常的」，多一點「你辛苦了，我們一起想辦法」。"
        ]
      },
      {
        "group": "vets",
        "tag": "獸醫同業",
        "date": "2026年10月",
        "title": "當獸醫，最累的是甚麼？",
        "excerpt": "每一件單獨看都不算甚麼，加起來卻很重。",
        "paras": [
          "朋友常問我：「做獸醫最辛苦嘅，係咪見到動物死？」我通常會笑一笑，不知道怎樣解釋。",
          "其實最累的，往往是那些疊在一起的東西：連續的夜班、一邊做手術一邊想著候診區的主人、要在幾分鐘內解釋費用、面對一個情緒激動的家庭，然後下一個病例已經在等。每一件單獨看都不算甚麼，加起來卻很重。",
          "讀輔導之後，我學會先把這些東西一件件拿出來看清楚，而不是一下子全部背在身上。看清楚，不一定能讓工作變輕，但會讓我對自己溫柔一點。"
        ]
      },
      {
        "group": "vets",
        "tag": "獸醫同業",
        "date": "2026年10月",
        "title": "櫃檯後面的那個人",
        "excerpt": "他們很少被問：「你今天還好嗎？」",
        "paras": [
          "在動物醫院裡，最先見到主人眼淚的，通常不是醫生，而是前台同事。電話響起時的慌亂、付款時的爭拗、毛孩離開後來接牠回家的那一刻，很多都發生在櫃檯前。",
          "我常常覺得，前台同事做的是一份沒有被寫進職位描述的工作：接住別人最脆弱的時刻，同時保持微笑，然後轉身接聽下一個電話。",
          "他們很少被問：「你今日還好嗎？」我希望我們都記得問。"
        ]
      }
    ],
    "empty": {
      "title": "目前還沒有文章發布，敬請期待。",
      "sub": "之後有新的感想或故事，會在這裡分享。",
      "link": "先讀讀給獸醫與醫護的職場身心文章 →"
    },
    "slogan": "用獸醫的角度照顧動物，用輔導的視角理解人",
    "footTag": "診療室外的輔導員"
  },
  "en": {
    "sub": "Essays",
    "nav": {
      "home": "Home",
      "owners": "Pet owners",
      "vets": "Vet professionals",
      "wall": "Pet Wall",
      "book": "Our services"
    },
    "hero": {
      "eyebrow": "Blog",
      "title": "Thoughts and stories",
      "sub": "Reflections from my path between veterinary medicine and counselling, for anyone who'd like to pause and read for a while.",
      "tag": ""
    },
    "postsTitle": "Latest posts",
    "ownersPostsTitle": "For pet owners",
    "vetsPostsTitle": "For vet professionals",
    "readMore": "Read more",
    "collapse": "Close",
    "sourceLabel": "Source: ",
    "sourceLink": "Read the original",
    "posts": [
      {
        "group": "owners",
        "tag": "Pet owners",
        "date": "October 2026",
        "title": "That sadness needs no apology",
        "excerpt": "Grief for a pet was never \"overreacting.\"",
        "paras": [
          "A client once sat down in my counselling room and opened with an apology: \"I know this is an overreaction; she was just a cat.\" Her cat had been with her for fourteen years, from her university dorm room to now. But as she said it, she looked down, as if she'd done something wrong.",
          "There's a term in psychology called disenfranchised grief, coined by Dr. Kenneth Doka, for losses that society doesn't openly recognise or allow us to mourn in public. Pet loss often falls into this category: people around us may say \"don't think about it too much\" or \"you can always get another one,\" and a grief that is already heavy becomes a lonely one too. A 2026 study by Maynooth University in Ireland, published in PLOS One, surveyed 975 adults who had lost someone close to them. It found that 7.5% of those who had lost a pet showed grief responses meeting the clinical threshold for prolonged grief disorder, strikingly close to the rates for losing a close friend (7.8%), a grandparent (8.3%) or a sibling (8.9%). 21% of respondents named their pet's death as the most distressing loss of their life.",
          "What I want to say to that client, and to anyone who has cried over a pet's death and then quietly apologised for it, is this: your sadness needs no explanation, and no apology. Fourteen years of companionship was real, and so is your grief. You weren't overreacting. You simply loved deeply."
        ]
      },
      {
        "group": "owners",
        "tag": "Pet owners",
        "date": "October 2026",
        "title": "The carers of the small hours",
        "excerpt": "Your tiredness is a mark that love leaves behind, not its opposite.",
        "paras": [
          "On night shifts in the ER, the waiting area in the small hours often holds a few very quiet people. It isn't their first visit: they carry bags of medication and can recite their pet's history and doses from memory. I always notice their eyes.",
          "As a vet, my attention used to rest mostly on the animal on the table. Since training as a counsellor, I've started to see the person standing beside it. They rarely talk about themselves, as if saying “I'm exhausted” would mean admitting they don't love enough.",
          "What I'd like to tell these carers is this: your tiredness is a mark that love leaves behind, not its opposite. And if one night all you want is to sit down and do nothing at all, that's okay too."
        ]
      },
      {
        "group": "owners",
        "tag": "Pet owners",
        "date": "October 2026",
        "title": "On the words “letting go”",
        "excerpt": "Many owners don't let go; they keep holding on, in a different way.",
        "paras": [
          "I have performed many euthanasias. Every time, there is a pause before the owner signs, and those few seconds feel very long. Sometimes someone asks me, “Doctor, what would you do if it were you?” I understand that what they are really asking is, “Am I doing the right thing?”",
          "Later, in the counselling room, I heard the other half of the story: months or even years after the decision, that question still echoes. And even when a pet dies naturally, many owners feel the same guilt: if only I'd noticed sooner, if only I'd stayed one more night.",
          "I've come to feel that “letting go” isn't quite the right phrase. Many owners don't let go; they keep holding on in another way: holding the memories, the questions, the love. Perhaps healing isn't about no longer asking, but about one day being able to answer yourself gently."
        ]
      },
      {
        "group": "owners",
        "tag": "Pet owners",
        "date": "October 2026",
        "title": "Still here, already missed",
        "excerpt": "There is a kind of grief that begins before the loss.",
        "paras": [
          "There is a kind of grief that begins before the loss. Your pet is still here, still eating, still curling up beside you, yet when you look at them, part of you is already rehearsing goodbye.",
          "Many owners tell me they don't dare cry in front of their pet in case they sense it, and don't dare tell anyone else in case they hear, “They're still here, don't overthink it.” So this grief becomes a lonely one.",
          "Grief that arrives early doesn't mean you've given up on them. It's simply love starting to learn how to say goodbye. In these days you can cry and you can laugh; you can care for them, and you can care for the part of you that doesn't want to let them go."
        ]
      },
      {
        "group": "owners",
        "tag": "Pet owners",
        "date": "October 2026",
        "title": "To the nervous owner in the consult room",
        "excerpt": "Your nerves are normal, because you care.",
        "paras": [
          "In the consult room I often meet owners more nervous than their pets: holding on tight, talking fast, asking again and again, “Will it hurt?” Some apologise to me: “Sorry, I'm just so anxious.”",
          "I used to wonder how to calm owners down. Now I'd rather say: your nerves are normal, because you care.",
          "Next time your heart races in the waiting room, take a breath. We're in this together, and you're doing really well."
        ]
      },
      {
        "group": "vets",
        "tag": "Vet professionals",
        "date": "October 2026",
        "title": "The cases we take home",
        "excerpt": "That unease is really our professional ethics speaking.",
        "paras": [
          "Some cases follow you home, after you've changed out of your scrubs, after you've got in the car. Not always the most serious one, but the one that “could have been saved, and wasn't”.",
          "When I first started, I thought that heaviness meant I wasn't strong enough and needed to learn to “let it go”. It was only when I came across the idea of moral distress that I understood: it came from knowing what was best for the animal, yet being unable to do it because of cost, an owner's decision or the system. That unease is really our professional ethics speaking.",
          "I no longer tell myself “don't think about it”. Instead I let myself admit: this made me sad. Sometimes, admitting it is already a form of care."
        ]
      },
      {
        "group": "vets",
        "tag": "Vet professionals",
        "date": "October 2026",
        "title": "To the nurses beside me",
        "excerpt": "Burnout is not a personal failure.",
        "paras": [
          "In the ER, the people I rely on most are the nurses. When three emergencies arrive on the ward at once in the middle of the night, they're the ones who place the IV lines, connect the oxygen and remember when every animal's next dose is due.",
          "I've also watched many wonderful nurses leave the profession, not because they stopped loving animals, but because they were too tired and too rarely seen. Every time I hear, “I really love this job, but I can't keep going,” it breaks my heart.",
          "Burnout is not a personal failure. I hope our profession can say a little less “it's supposed to be hard” and a little more “you've worked so hard, let's figure this out together.”"
        ]
      },
      {
        "group": "vets",
        "tag": "Vet professionals",
        "date": "October 2026",
        "title": "What's the hardest part of being a vet?",
        "excerpt": "Each thing on its own is small; together they weigh a lot.",
        "paras": [
          "Friends often ask me, “Is the hardest part of being a vet seeing animals die?” I usually just smile; it's hard to explain.",
          "What's most tiring is often everything stacked together: back-to-back night shifts, operating while thinking about the owner in the waiting room, explaining costs in a few minutes, supporting a distressed family, and then the next case is already waiting. Each thing on its own is small; together they weigh a lot.",
          "Counselling taught me to take these things out one by one and look at them clearly, instead of carrying them all at once. Seeing them clearly doesn't always make the work lighter, but it helps me be a little gentler with myself."
        ]
      },
      {
        "group": "vets",
        "tag": "Vet professionals",
        "date": "October 2026",
        "title": "The person behind the front desk",
        "excerpt": "They are rarely asked, “Are you okay today?”",
        "paras": [
          "In an animal hospital, the first person to see an owner's tears is often not the vet but the front-desk team. The panic when the phone rings, the arguments at payment, the moment someone comes to take their pet home for the last time. So much of it happens at the counter.",
          "I often think the front desk does a job that was never written into the job description: holding people in their most fragile moments, keeping a smile, and then turning to answer the next call.",
          "They are rarely asked, “Are you okay today?” I hope we all remember to ask."
        ]
      }
    ],
    "empty": {
      "title": "No posts yet. Stay tuned.",
      "sub": "New reflections and stories will be shared here.",
      "link": "Meanwhile, read the wellbeing articles for vets and vet nurses →"
    },
    "slogan": "Caring for animals as a vet, understanding people as a counsellor",
    "footTag": "A counsellor beyond the consultation room"
  }
};

window.CONTENT.blog = {
  "zh": {
    "sub": "寵物牆投稿區",
    "nav": {
      "home": "首頁",
      "essays": "隨筆手記",
      "book": "預約服務"
    },
    "hero": {
      "eyebrow": "寵物牆 · SHARE YOUR STORY",
      "title": "寫下你和牠的故事",
      "sub": "這裡是一個溫柔的角落，讓你分享和寵物之間的故事和感想。每一則投稿我都會親自閱讀。",
      "tag": ""
    },
    "share": {
      "title": "分享你的故事",
      "p1": "如果你也想說說自己與寵物的故事，或是一些感想，歡迎寄給我。每一則投稿我都會親自閱讀；若你同意公開分享，經整理後可能會刊登在這個部落格（不會顯示你的真實姓名或 Email）。",
      "p2": "按下方按鈕會開啟一封已填好格式的電郵，想說多少都可以，不需要很完整或很正式。如有照片，也可以直接附加在郵件中。",
      "gmail": "用 Gmail 網頁版寄出",
      "app": "開啟郵件程式",
      "or": "或直接寄到",
      "include": "電郵內請註明",
      "fields": [
        {
          "k": "暱稱",
          "v": "刊登時只會顯示暱稱"
        },
        {
          "k": "是否同意公開分享",
          "v": "願意公開，或不公開、只寫給 Dr. Heibe 看"
        },
        {
          "k": "希望的回覆方式",
          "v": "電郵私下回覆／部落格公開回應／不需要回覆"
        },
        {
          "k": "你的故事或感想",
          "v": "想說多少都可以"
        }
      ],
      "subject": "部落格故事投稿：",
      "lines": [
        "暱稱：",
        "是否同意公開分享（願意公開／不公開，僅給 Dr. Heibe 看）：",
        "希望的回覆方式（電郵私下回覆／可於部落格公開回應／不需要回覆）：",
        "",
        "我的故事或感想：",
        ""
      ]
    },
    "picsOpenLabel": "收合個人資料收集聲明 ▲",
    "picsClosedLabel": "個人資料收集及使用聲明（請詳閱）▼",
    "pics": [
      {
        "k": "收集目的：",
        "v": "你提供的資料僅用於審核你希望分享的故事、考慮是否於本部落格刊登，以及在你需要時與你聯繫回覆。"
      },
      {
        "k": "資料類別：",
        "v": "暱稱、Email、故事內容，以及你對是否公開分享及回覆方式的選擇（若你附加照片，亦包括該等照片）。"
      },
      {
        "k": "資料轉交：",
        "v": "資料只會直接寄送到 Dr. Heibe 本人的電郵信箱，不經第三方系統或資料庫儲存。若你選擇公開分享並經審核通過，故事內容（不含真實姓名或 Email）可能會刊登於本部落格；除此以外，不會轉交予任何第三方。"
      },
      {
        "k": "查閱及更正：",
        "v": "你有權要求查閱、更正或移除我們所持有關於你的個人資料，請電郵至 dr.heibelau.work@gmail.com。本聲明遵守香港《個人資料（私隱）條例》（第486章）。"
      }
    ],
    "slogan": "用獸醫的角度照顧動物，用輔導的視角理解人",
    "footTag": "診療室外的輔導員"
  },
  "en": {
    "sub": "Pet Wall",
    "nav": {
      "home": "Home",
      "essays": "Essays",
      "book": "Our services"
    },
    "hero": {
      "eyebrow": "PET WALL · SHARE YOUR STORY",
      "title": "Tell me about you and your pet",
      "sub": "A gentle corner to share your story and feelings about your pet. I personally read every submission.",
      "tag": ""
    },
    "share": {
      "title": "Share your story",
      "p1": "If you'd like to tell me about you and your pet, or share a few thoughts, I'd love to hear from you. I read every story myself. If you agree, it may be lightly edited and published here (without your real name or email).",
      "p2": "The buttons below open a ready-to-fill email. Write as much or as little as you like; it doesn't need to be polished or complete. You're welcome to attach photos too.",
      "gmail": "Send with Gmail",
      "app": "Open email app",
      "or": "Or email directly:",
      "include": "Please include",
      "fields": [
        {
          "k": "Nickname",
          "v": "Only your nickname is shown if published"
        },
        {
          "k": "Consent to publish",
          "v": "Happy to share publicly, or only for Dr. Heibe to read"
        },
        {
          "k": "Preferred reply",
          "v": "Private email reply / public reply on the blog / no reply needed"
        },
        {
          "k": "Your story or thoughts",
          "v": "As much or as little as you like"
        }
      ],
      "subject": "Blog story submission: ",
      "lines": [
        "Nickname:",
        "Consent to publish (yes, share publicly / no, only for Dr. Heibe):",
        "Preferred reply (private email / public reply on the blog / no reply needed):",
        "",
        "My story or thoughts:",
        ""
      ]
    },
    "picsOpenLabel": "Hide Personal Information Collection Statement ▲",
    "picsClosedLabel": "Personal Information Collection Statement ▼",
    "pics": [
      {
        "k": "Purpose: ",
        "v": "The information you provide is used only to review the story you wish to share, decide whether to publish it on this blog, and contact you if you would like a reply."
      },
      {
        "k": "Data collected: ",
        "v": "Nickname, email, your story, and your choices about publication and replies (including any photos you attach)."
      },
      {
        "k": "Transfer: ",
        "v": "Your information is sent directly to Dr. Heibe's own email inbox and is not stored in any third-party system or database. If you agree to publication and your story is approved, its content (without your real name or email) may appear on this blog; otherwise it is not passed to any third party."
      },
      {
        "k": "Access and correction: ",
        "v": "You may request access to, correction or removal of your personal data by emailing dr.heibelau.work@gmail.com. This statement follows the Hong Kong Personal Data (Privacy) Ordinance (Cap. 486)."
      }
    ],
    "slogan": "Caring for animals as a vet, understanding people as a counsellor",
    "footTag": "A counsellor beyond the consultation room"
  }
};
