/* ==========================================================================
   VoiceMC 多言語対応（全ページで defer 読み込み。main.js より前に置く）

   ・表示言語は head 内のスクリプトが「?lang= → 保存された選択 → ブラウザの設定言語」の順で決める
   ・ページの HTML に書かれている日本語が原文。下の表で日本語の文と一致した部分を翻訳に置き換える
   ・日本語の文を書き換えたときは、表の1列目（日本語）も同じ文に直すこと
     （一致しない文は翻訳されず、日本語のまま表示される）

   表の列：[日本語, English, 简体中文, 繁體中文（台灣）, 繁體中文（香港）]
   ※ 香港の列を省略した行は、台灣と同じ文を使う
   ========================================================================== */
window.VCMC_I18N_ROWS = [
  // ── 共通（ヘッダー・フッター） ──
  ['本文へスキップ', 'Skip to content', '跳到正文', '跳至主要內容'],
  ['VoiceMC トップ', 'VoiceMC home', 'VoiceMC 首页', 'VoiceMC 首頁'],
  ['メインメニュー', 'Main menu', '主菜单', '主選單'],
  ['参加方法', 'How to join', '加入方式', '加入方式', '加入方法'],
  ['About', 'About', '关于', '關於'],
  ['サーバー', 'Servers', '服务器', '伺服器'],
  ['ルール', 'Rules', '规则', '規則'],
  ['コマンド', 'Commands', '命令', '指令'],
  ['投票', 'Vote', '投票', '投票'],
  ['Discordに参加', 'Join Discord', '加入 Discord', '加入 Discord'],
  ['テーマを切り替え', 'Toggle theme', '切换主题', '切換主題'],
  ['メニューを開く', 'Open menu', '打开菜单', '開啟選單', '打開選單'],
  ['メニューを閉じる', 'Close menu', '关闭菜单', '關閉選單'],
  ['声でつながる、Minecraftの世界。', 'A Minecraft world connected by voice.', '用声音连接的 Minecraft 世界。', '用聲音連結的 Minecraft 世界。'],
  ['サーバーアドレス vcmc.jp をコピー', 'Copy server address vcmc.jp', '复制服务器地址 vcmc.jp', '複製伺服器位址 vcmc.jp', '複製伺服器地址 vcmc.jp'],
  ['サイト内リンク', 'Site links', '站内链接', '站內連結'],
  ['外部リンク', 'External links', '外部链接', '外部連結'],
  ['トップ', 'Home', '首页', '首頁'],
  ['ホーム', 'Home', '首页', '首頁'],
  ['パンくずリスト', 'Breadcrumb', '面包屑导航', '導覽路徑'],
  ['ページトップへ', 'Back to top', '返回顶部', '回到頂端', '返回頁頂'],
  ['コピーしました', 'Copied', '已复制', '已複製'],
  ['手動でコピーしてください', 'Please copy it manually', '请手动复制', '請手動複製'],

  // ── トップページ ──
  ['VoiceMC | 配信フレンドリーなボイスサーバー', 'VoiceMC | A stream-friendly voice chat server', 'VoiceMC | 适合直播的语音服务器', 'VoiceMC | 對直播友善的語音伺服器'],
  ['Simple Voice Chat対応のMinecraft Java版サーバー（アドレス vcmc.jp）。配信者もリスナーも、誰でも参加OK。近接ボイスチャットでわいわい遊ぼう。',
    'A Minecraft Java Edition server with Simple Voice Chat (address: vcmc.jp). Streamers and viewers alike — everyone’s welcome. Come hang out with proximity voice chat!',
    '支持 Simple Voice Chat 的 Minecraft Java 版服务器（地址 vcmc.jp）。无论主播还是观众，任何人都可以加入。一起用近距离语音热闹地玩吧！',
    '支援 Simple Voice Chat 的 Minecraft Java 版伺服器（位址 vcmc.jp）。不論直播主還是觀眾，任何人都能加入。一起用近距離語音熱鬧地玩吧！',
    '支援 Simple Voice Chat 的 Minecraft Java 版伺服器（地址 vcmc.jp）。無論主播還是觀眾，任何人都可以加入。一起用近距離語音熱鬧地玩吧！'],
  ['<em>声</em>でつながる、<br>Minecraftの世界。',
    'A Minecraft world,<br>connected by <em>voice</em>.',
    '用<em>声音</em>连接的<br>Minecraft 世界。',
    '用<em>聲音</em>連結的<br>Minecraft 世界。'],
  ['配信者も、リスナーも、純粋なサバイバル勢も。<br>近接ボイスチャットで一緒に遊べる、誰でも歓迎のサーバーです。',
    'Streamers, viewers, and pure survival players alike.<br>Play together with proximity voice chat — everyone is welcome here.',
    '无论是主播、观众，还是纯生存玩家。<br>这里是能用近距离语音一起游玩、欢迎所有人的服务器。',
    '不論是直播主、觀眾，還是純生存玩家。<br>這裡是能用近距離語音一起遊玩、歡迎所有人的伺服器。',
    '無論是主播、觀眾，還是純生存玩家。<br>這裡是可以用近距離語音一起遊玩、歡迎所有人的伺服器。'],
  ['接続中のプレイヤー', 'Players online', '在线玩家', '線上玩家', '在線玩家'],
  ['ステータスを取得中...', 'Checking status...', '正在获取状态...', '正在取得狀態...', '正在讀取狀態...'],
  ['オンライン', 'Online', '在线', '線上', '在線'],
  ['バージョン', 'Version', '版本', '版本'],
  ['現在オフラインです', 'Currently offline', '当前离线', '目前離線', '現時離線'],
  ['ステータスを取得できませんでした', 'Couldn’t get the server status', '无法获取状态', '無法取得狀態', '未能讀取狀態'],
  ['IPをコピー', 'Copy IP', '复制 IP', '複製 IP'],
  ['※ サーバーへの参加にはDiscordへの加入を推奨しています', '* We recommend joining our Discord before you join the server', '※ 建议在加入服务器前先加入 Discord', '※ 建議在加入伺服器前先加入 Discord'],

  ['3ステップで始める', 'Get started in 3 steps', '只需三步即可开始', '只要三步驟就能開始', '只需三個步驟即可開始'],
  ['Discordに参加する', 'Join our Discord', '加入 Discord', '加入 Discord'],
  ['まず公式Discordサーバーへの参加を推奨しています。参加前に<a href="rules.html">ルール・禁止事項</a>を必ずご確認ください。',
    'We recommend joining our official Discord server first. Be sure to read the <a href="rules.html">rules and prohibited actions</a> before you join.',
    '建议先加入官方 Discord 服务器。加入前请务必阅读<a href="rules.html">规则与禁止事项</a>。',
    '建議先加入官方 Discord 伺服器。加入前請務必詳閱<a href="rules.html">規則與禁止事項</a>。',
    '建議先加入官方 Discord 伺服器。加入前請務必細閱<a href="rules.html">規則及禁止事項</a>。'],
  ['Modを導入して接続', 'Install the mod and connect', '安装模组并连接', '安裝模組並連線', '安裝模組並連接'],
  ['<b>Simple Voice Chat</b>（Mod）を導入してサーバーに接続。ゲーム内でマイクの設定をすれば準備完了です。',
    'Install <b>Simple Voice Chat</b> (a mod) and connect to the server. Set up your mic in-game and you’re ready to go.',
    '安装 <b>Simple Voice Chat</b>（模组）后连接服务器。在游戏内设置好麦克风就准备就绪了。',
    '安裝 <b>Simple Voice Chat</b>（模組）後連線到伺服器。在遊戲內設定好麥克風就準備完成了。',
    '安裝 <b>Simple Voice Chat</b>（模組）後連接伺服器。在遊戲內設定好咪高峰就準備完成了。'],
  ['Modrinthでダウンロード', 'Download on Modrinth', '在 Modrinth 下载', '到 Modrinth 下載', '在 Modrinth 下載'],
  ['自由に遊ぶ', 'Play your way', '自由游玩', '自由遊玩'],
  ['サバイバルを楽しむもよし、配信企画に使うもよし。ルールを守って自由に楽しみましょう。',
    'Enjoy survival, or use it for your stream projects. Just follow the rules and have fun.',
    '可以享受生存，也可以用来做直播企划。遵守规则，尽情享受吧。',
    '可以享受生存，也可以拿來做直播企劃。遵守規則，盡情享受吧。',
    '可以享受生存，也可以用來做直播企劃。遵守規則，盡情享受吧。'],
  ['コマンドを見る', 'View commands', '查看命令', '查看指令'],

  ['サーバーの特徴', 'Features', '服务器特色', '伺服器特色'],
  ['近接ボイスチャット', 'Proximity voice chat', '近距离语音聊天', '近距離語音聊天'],
  ['Simple Voice Chatによる、その場にいるような臨場感のある通話',
    'Immersive voice chat powered by Simple Voice Chat — like you’re really there',
    '通过 Simple Voice Chat 实现身临其境的通话',
    '透過 Simple Voice Chat 實現身歷其境的通話'],
  ['近接ボイスチャットのイメージ図。近くのプレイヤーの声ははっきり、遠いと小さく聞こえ、範囲外では聞こえない。',
    'Proximity voice chat diagram. Nearby players sound clear, distant players sound quieter, and players out of range can’t be heard.',
    '近距离语音聊天示意图。附近玩家的声音清晰，距离较远时声音变小，超出范围就听不到。',
    '近距離語音聊天示意圖。附近玩家的聲音清楚，距離較遠時聲音變小，超出範圍就聽不到。'],
  ['近い：はっきり聞こえる', 'Near: heard clearly', '近：听得很清楚', '近：聽得很清楚'],
  ['遠い：小さく聞こえる', 'Far: heard quietly', '远：声音较小', '遠：聲音較小'],
  ['範囲外：聞こえない', 'Out of range: silent', '范围外：听不到', '範圍外：聽不到'],
  ['配信・動画投稿OK', 'Streaming & videos welcome', '欢迎直播和发布视频', '歡迎直播與上傳影片', '歡迎直播及上載影片'],
  ['配信者向けの配慮も充実しており、安心してコンテンツ制作に使えます',
    'We look out for streamers, so you can create content with peace of mind',
    '为主播考虑得十分周到，可以安心进行内容创作',
    '為直播主考慮得十分周到，可以安心進行內容創作',
    '為主播考慮得十分周到，可以安心進行內容創作'],
  ['ワールドマップ', 'World map', '世界地图', '世界地圖'],
  ['squaremapによるリアルタイムのマップを公開中。ブラウザからいつでもワールドを確認できます',
    'A live map powered by squaremap. Explore the world from your browser anytime',
    '我们公开了基于 squaremap 的实时地图。随时都能在浏览器中查看世界',
    '我們公開了由 squaremap 製作的即時地圖。隨時都能在瀏覽器中查看世界',
    '我們公開了由 squaremap 製作的實時地圖。隨時都可以在瀏覽器中查看世界'],
  ['WebMapを開く', 'Open WebMap', '打开 WebMap', '開啟 WebMap', '打開 WebMap'],

  ['サーバー紹介', 'Our servers', '服务器介绍', '伺服器介紹'],
  ['ハブのNPCから、行きたい場所を選んで移動できます。資源ワールドへは <code class="kbd">/resource</code>、メインワールドへは <code class="kbd">/main</code>、ハブへは <code class="kbd">/hub</code> でいつでも移動できます。',
    'Pick where you want to go from the NPCs in the hub. You can also move anytime with <code class="kbd">/resource</code> to the resource worlds, <code class="kbd">/main</code> to the main world and <code class="kbd">/hub</code> to the hub.',
    '在大厅的 NPC 处选择想去的地方即可前往。也可以随时用 <code class="kbd">/resource</code> 前往资源世界、用 <code class="kbd">/main</code> 返回主世界、用 <code class="kbd">/hub</code> 返回大厅。',
    '在大廳的 NPC 選擇想去的地方就能前往。也可以隨時用 <code class="kbd">/resource</code> 前往資源世界、用 <code class="kbd">/main</code> 回到主世界、用 <code class="kbd">/hub</code> 回到大廳。',
    '在大廳的 NPC 選擇想去的地方便可前往。亦可隨時用 <code class="kbd">/resource</code> 前往資源世界、用 <code class="kbd">/main</code> 返回主世界、用 <code class="kbd">/hub</code> 返回大廳。'],
  ['ハブに並んだ行き先ごとのNPC', 'NPCs lined up in the hub, one for each destination', '大厅里通往各处的 NPC', '大廳裡通往各處的 NPC'],
  ['ハブ（ロビー）の様子', 'The hub (lobby)', '大厅（Hub）', '大廳（Hub）'],
  ['メインワールド', 'Main world', '主世界', '主世界'],
  ['VoiceMCのメインとなるサバイバルワールドです。みんなと一緒に、建築や冒険を自由に楽しめます。',
    'VoiceMC’s main survival world. Build and adventure freely together with everyone.',
    'VoiceMC 的主要生存世界。可以和大家一起自由地建筑和冒险。',
    'VoiceMC 的主要生存世界。可以和大家一起自由地建築與冒險。',
    'VoiceMC 的主要生存世界。可以和大家一起自由建築及冒險。'],
  ['サバイバル', 'Survival', '生存', '生存'],
  ['資源ワールド', 'Resource worlds', '资源世界', '資源世界'],
  ['資源集めのためのワールドです。オーバーワールド・ネザー・エンドの3つがあり、Minecraftのバージョンが上がるタイミングでリセットされます。',
    'Worlds for gathering resources, with an Overworld, a Nether and an End. They are reset whenever Minecraft gets a version update.',
    '用于收集资源的世界，主世界、下界、末地三个维度都有。每当 Minecraft 版本更新时都会重置。',
    '用來收集資源的世界，主世界、地獄、終界三個維度都有。每當 Minecraft 版本更新時都會重置。',
    '用來收集資源的世界，設有主世界、地獄及終界三個維度。每當 Minecraft 版本更新時均會重置。'],
  ['バージョン更新でリセット', 'Resets on version updates', '版本更新时重置', '版本更新時重置'],
  ['サーバーの様子', 'Around the server', '服务器一览', '伺服器一覽'],
  ['WebMapでワールドを見る', 'Explore the world on WebMap', '在 WebMap 上查看世界', '在 WebMap 上查看世界'],
  ['もっと見る（全 {n} 枚）', 'See more ({n} in total)', '查看更多（共 {n} 张）', '查看更多（共 {n} 張）'],
  ['もっと見る', 'See more', '查看更多', '查看更多'],
  // ── ギャラリー（gallery.html） ──
  ['ギャラリー | VoiceMC', 'Gallery | VoiceMC', '图库 | VoiceMC', '圖庫 | VoiceMC'],
  ['VoiceMCサーバーで撮ったスクリーンショットのギャラリー。', 'A gallery of screenshots taken on the VoiceMC server.', '在 VoiceMC 服务器拍摄的截图图库。', '在 VoiceMC 伺服器拍攝的截圖圖庫。'],
  ['ギャラリー', 'Gallery', '图库', '圖庫'],
  ['VoiceMCのサーバーで撮ったスクリーンショットです。画像を押すと大きく表示されます。',
    'Screenshots taken on the VoiceMC server. Click or tap an image to enlarge it.',
    '在 VoiceMC 服务器拍摄的截图。点击图片即可放大查看。',
    '在 VoiceMC 伺服器拍攝的截圖。點擊圖片即可放大檢視。',
    '在 VoiceMC 伺服器拍攝的截圖。按一下圖片即可放大查看。'],
  ['全 {n} 枚', '{n} screenshots', '共 {n} 张', '共 {n} 張'],
  ['スクリーンショット {n} を拡大表示', 'Enlarge screenshot {n}', '放大截图 {n}', '放大截圖 {n}'],
  ['サーバースクリーンショット {n}', 'Server screenshot {n}', '服务器截图 {n}', '伺服器截圖 {n}'],
  ['スクリーンショットは近日公開予定です。', 'Screenshots coming soon.', '截图即将公开。', '截圖即將公開。'],
  ['画像ビューワー', 'Image viewer', '图片查看器', '圖片檢視器', '圖片瀏覽器'],
  ['閉じる', 'Close', '关闭', '關閉'],
  ['前の画像', 'Previous image', '上一张', '上一張'],
  ['次の画像', 'Next image', '下一张', '下一張'],

  ['お問い合わせ・サポート', 'Contact & support', '联系与支持', '聯絡與支援', '聯絡及支援'],
  ['お問い合わせ', 'Contact', '联系我们', '聯絡我們'],
  ['一般的なサポート', 'General support', '一般支持', '一般支援'],
  ['公式Discordのスレッドへどうぞ。', 'Please post in a thread on our official Discord.', '请到官方 Discord 的子区中提问。', '請到官方 Discord 的討論串詢問。', '請到官方 Discord 的討論串查詢。'],
  ['個人的なサポート', 'Private support', '个人支持', '個人支援'],
  ['座標や個人情報を含む内容、異議申し立てなどは、Discord の <span class="handle">@ShusakuNamiki</span> へDMをお願いします。',
    'For anything involving coordinates or personal information, or to appeal a decision, please DM <span class="handle">@ShusakuNamiki</span> on Discord.',
    '涉及坐标、个人信息的内容或申诉等，请在 Discord 私信 <span class="handle">@ShusakuNamiki</span>。',
    '涉及座標、個人資料的內容或申訴等，請在 Discord 私訊 <span class="handle">@ShusakuNamiki</span>。'],
  ['寄付について', 'Donations', '关于捐赠', '關於捐款'],
  ['ご支援いただける方はDiscordで <span class="handle">@ShusakuNamiki</span> にDMをお願いします。',
    'If you’d like to support us, please DM <span class="handle">@ShusakuNamiki</span> on Discord.',
    '如果愿意支持我们，请在 Discord 私信 <span class="handle">@ShusakuNamiki</span>。',
    '如果願意支持我們，請在 Discord 私訊 <span class="handle">@ShusakuNamiki</span>。'],
  ['あなたの声を、<br>待ってます。', 'We can’t wait<br>to hear your voice.', '期待听见<br>你的声音。', '期待聽見<br>你的聲音。'],
  ['Java版 / Simple Voice Chat 対応。配信者もリスナーも、誰でも参加OKです。',
    'Java Edition / Simple Voice Chat ready. Streamers, viewers — everyone is welcome.',
    'Java 版／支持 Simple Voice Chat。无论主播还是观众，任何人都可以加入。',
    'Java 版／支援 Simple Voice Chat。不論直播主還是觀眾，任何人都能加入。',
    'Java 版／支援 Simple Voice Chat。無論主播還是觀眾，任何人都可以加入。'],
  ['キーワードを入力...', 'Enter a keyword...', '输入关键词...', '輸入關鍵字...'],
  ['開く', 'Open', '打开', '開啟', '打開'],
  ['違います', 'Nope.', '不对', '不對'],

  // ── ルール ──
  ['ルール＆ガイドライン | VoiceMC', 'Rules & Guidelines | VoiceMC', '规则与指南 | VoiceMC', '規則與指南 | VoiceMC', '規則及指引 | VoiceMC'],
  ['VoiceMCサーバーのルールとプレイガイドライン。快適なサーバー環境のために守るべきマナーを確認できます。',
    'Rules and play guidelines for the VoiceMC server — the etiquette that keeps the server enjoyable for everyone.',
    'VoiceMC 服务器的规则与游玩指南。在这里确认维持舒适服务器环境所需遵守的礼仪。',
    'VoiceMC 伺服器的規則與遊玩指南。在這裡確認維持舒適伺服器環境所需遵守的禮儀。',
    'VoiceMC 伺服器的規則及遊玩指引。在這裡確認維持舒適伺服器環境所需遵守的禮儀。'],
  ['ルール＆ガイドライン', 'Rules & Guidelines', '规则与指南', '規則與指南', '規則及指引'],
  ['快適なサーバー環境のため、以下のルールをお守りください。', 'To keep the server enjoyable for everyone, please follow the rules below.', '为了营造舒适的服务器环境，请遵守以下规则。', '為了維持舒適的伺服器環境，請遵守以下規則。'],
  ['禁止事項', 'Prohibited actions', '禁止事项', '禁止事項'],
  ['プレイガイド', 'Play guide', '游玩指南', '遊玩指南', '遊玩指引'],
  ['違反が確認された場合、警告またはサーバーからの退出・BANの対象となります。',
    'Violations may result in a warning, removal from the server, or a ban.',
    '一经确认违规，将会受到警告、被移出服务器或封禁。',
    '一經確認違規，將會受到警告、被移出伺服器或封鎖（BAN）。',
    '一經確認違規，將會被警告、踢出伺服器或封禁（BAN）。'],
  ['配信関連', 'Streaming', '直播相关', '直播相關'],
  ['配信者ロール以外の方が、自分の配信URLを貼る行為', 'Posting your own stream URL without the Streamer role', '没有主播身份组却张贴自己的直播链接', '沒有直播主身分組卻張貼自己的直播網址', '沒有主播身分組卻張貼自己的直播連結'],
  ['プレイ・チャット関連', 'Gameplay & chat', '游戏与聊天相关', '遊戲與聊天相關', '遊戲及聊天相關'],
  ['Simple Voice Chatを導入せずメインワールドに参加する行為', 'Joining the main world without Simple Voice Chat installed', '未安装 Simple Voice Chat 就进入主世界', '未安裝 Simple Voice Chat 就進入主世界'],
  ['外部VC（Discordなど）での会話（VoiceMC公式Discordでのボイスチャットは可）',
    'Talking over external voice chat such as Discord (voice chat in the official VoiceMC Discord is fine)',
    '使用外部语音（如 Discord）交谈（VoiceMC 官方 Discord 的语音聊天除外）',
    '使用外部語音（如 Discord）交談（VoiceMC 官方 Discord 的語音聊天除外）'],
  ['合意のないPvP行為', 'PvP without mutual consent', '未经双方同意的 PvP', '未經雙方同意的 PvP'],
  ['荒らし・迷惑行為', 'Griefing or harassment', '恶意破坏、骚扰行为', '惡意破壞、騷擾行為'],
  ['チート・不正行為', 'Cheating or other unfair play', '作弊、违规行为', '作弊、不正當行為'],
  ['卑猥または公序良俗に反する建築・発言', 'Obscene or offensive builds or messages', '猥亵或违背公序良俗的建筑与发言', '猥褻或違反善良風俗的建築與發言', '猥褻或有違公眾道德的建築及言論'],
  ['特定の思想・宗教・政治的主張を含む建築・発言', 'Builds or messages promoting specific ideologies, religions, or political views', '包含特定思想、宗教、政治主张的建筑与发言', '包含特定思想、宗教、政治主張的建築與發言', '包含特定思想、宗教、政治主張的建築及言論'],
  ['運営の指示に従わない行為', 'Ignoring instructions from staff', '不服从管理团队的指示', '不服從管理團隊的指示'],
  ['他プレイヤーの許可なしに建築物を破壊する行為', 'Destroying other players’ builds without permission', '未经许可破坏其他玩家的建筑', '未經許可破壞其他玩家的建築'],
  ['バグ・不具合・エクスプロイトの悪用', 'Abusing bugs, glitches, or exploits', '利用 Bug、故障或漏洞', '濫用 Bug、故障或漏洞'],
  ['PvP補助・自動化マクロなどの不正MODやスクリプトの使用', 'Using unfair mods or scripts such as PvP assists or automation macros', '使用 PvP 辅助、自动化宏等不正当的模组或脚本', '使用 PvP 輔助、自動化巨集等不正當的模組或腳本'],
  ['他プレイヤーへの誹謗中傷・煽り行為', 'Insulting, defaming, or provoking other players', '诽谤中伤、挑衅其他玩家', '誹謗中傷、挑釁其他玩家'],
  ['スパム・無断宣伝行為', 'Spamming or unauthorized advertising', '刷屏、擅自宣传', '洗版、未經許可的宣傳'],
  ['個人情報の共有・晒し行為', 'Sharing or exposing personal information (doxxing)', '分享、曝光他人个人信息（人肉）', '分享、公開他人個人資料（肉搜）', '分享、公開他人個人資料（起底）'],
  ['ピザにパイナップルを乗せる行為', 'Putting pineapple on pizza', '在披萨上放菠萝', '在披薩上放鳳梨', '在薄餅上放菠蘿'],
  ['プレイガイド（推奨）', 'Play guide (recommended)', '游玩指南（建议）', '遊玩指南（建議）', '遊玩指引（建議）'],
  ['強制ではありませんが、みんなが気持ちよく遊べる環境づくりにご協力ください。',
    'These aren’t mandatory, but please help us keep the server a pleasant place for everyone.',
    '以下并非强制规定，但请协助营造让大家都能愉快游玩的环境。',
    '以下並非強制規定，但請協助營造讓大家都能愉快遊玩的環境。'],
  ['コミュニケーション', 'Communication', '交流', '交流', '溝通'],
  ['丁寧な言葉遣いと節度ある態度を心がけましょう', 'Use polite language and be considerate', '请注意用语礼貌，保持有分寸的态度', '請注意用字遣詞，保持有分寸的態度', '請注意用詞禮貌，保持有分寸的態度'],
  ['初対面のプレイヤーには軽い挨拶を。友好的な雰囲気づくりを意識してください', 'Say hi to players you meet for the first time, and help keep things friendly', '遇到初次见面的玩家，就打个招呼吧。请留意营造友好的氛围', '遇到初次見面的玩家，就打聲招呼吧。請留意營造友善的氣氛'],
  ['不快な発言を見かけても過度に反応せず、運営へ報告を', 'If you see something offensive, don’t overreact — report it to staff', '看到令人不快的发言时不要过度反应，请向管理团队报告', '看到令人不快的發言時不要過度反應，請向管理團隊回報', '看到令人不快的言論時不要過度反應，請向管理團隊舉報'],
  ['プレイマナー', 'Play etiquette', '游戏礼仪', '遊戲禮儀'],
  ['他プレイヤーの建築物を壊さず・荒らさず・尊重しましょう', 'Respect other players’ builds — don’t break or grief them', '尊重其他玩家的建筑，不要破坏或捣乱', '尊重其他玩家的建築，不要破壞或搗亂'],
  ['共用施設やチェストは譲り合って利用してください', 'Share common facilities and chests with others', '公共设施和箱子请互相谦让使用', '公共設施和箱子請互相禮讓使用'],
  ['AFKする場合は安全な場所に移動しておくと◎', 'If you go AFK, it’s best to move somewhere safe first', '挂机（AFK）时最好先移动到安全的地方', '掛機（AFK）時最好先移動到安全的地方'],
  ['Mobの過密飼育・大型装置など、サーバー負荷をかける行為は控えめに', 'Go easy on things that strain the server, like overcrowded mob farms or huge contraptions', '请适度控制高密度养殖生物、大型装置等会增加服务器负担的行为', '請適度控制高密度飼養生物、大型裝置等會增加伺服器負擔的行為'],
  ['配信中は他プレイヤーへの配慮を忘れずに', 'While streaming, be mindful of other players', '直播时请别忘了顾及其他玩家', '直播時請別忘了顧及其他玩家'],
  ['配信・撮影を行う場合は <code class="kbd">/stream on</code> や <code class="kbd">/rec on</code> で周囲に表示し、終了後は <code class="kbd">/stream off</code> <code class="kbd">/rec off</code> で解除しましょう',
    'When streaming or recording, let others know with <code class="kbd">/stream on</code> or <code class="kbd">/rec on</code>, and turn it off with <code class="kbd">/stream off</code> <code class="kbd">/rec off</code> when you’re done',
    '直播或录像时，请用 <code class="kbd">/stream on</code> 或 <code class="kbd">/rec on</code> 告知周围的玩家，结束后用 <code class="kbd">/stream off</code> <code class="kbd">/rec off</code> 解除',
    '直播或錄影時，請用 <code class="kbd">/stream on</code> 或 <code class="kbd">/rec on</code> 讓周圍的玩家知道，結束後用 <code class="kbd">/stream off</code> <code class="kbd">/rec off</code> 解除'],
  ['視聴者にもルールを簡単に伝えてもらえると助かります', 'It helps if you briefly share the rules with your viewers too', '如果也能向观众简单说明规则就太好了', '如果也能向觀眾簡單說明規則就太好了'],
  ['配信タイトルにサーバー名を入れてもOKです！', 'Feel free to put the server name in your stream title!', '直播标题里放上服务器名称也没问题！', '直播標題裡放上伺服器名稱也沒問題！'],
  ['運営への協力', 'Helping the staff', '协助管理团队', '協助管理團隊'],
  ['不具合やバグを発見した場合は、詳細を添えて運営へ報告してください', 'If you find a glitch or bug, please report it to staff with details', '如果发现故障或 Bug，请附上详细情况向管理团队报告', '如果發現故障或 Bug，請附上詳細情況向管理團隊回報', '如果發現故障或 Bug，請附上詳細情況向管理團隊報告'],
  ['ルールや仕様に関する質問は、気軽にスタッフまで', 'Feel free to ask staff about the rules or how things work', '有关规则或机制的问题，欢迎随时询问工作人员', '關於規則或機制的問題，歡迎隨時詢問工作人員', '關於規則或機制的問題，歡迎隨時向職員查詢'],

  // ── コマンド ──
  ['コマンドガイド | VoiceMC', 'Command Guide | VoiceMC', '命令指南 | VoiceMC', '指令指南 | VoiceMC'],
  ['VoiceMCサーバーで使えるコマンド一覧。基本操作からチェスト保護、Webマップ、配信・撮影、投票まで。',
    'Commands you can use on the VoiceMC server — from the basics to chest protection, the web map, streaming and recording, and voting.',
    'VoiceMC 服务器可用命令一览。从基本操作到箱子保护、网页地图、直播与录像、投票。',
    'VoiceMC 伺服器可用指令一覽。從基本操作到箱子保護、網頁地圖、直播與錄影、投票。'],
  ['サーバーで使えるコマンド', 'Server commands', '服务器可用命令', '伺服器可用指令'],
  ['コマンド名をクリックするとコピーできます。', 'Click a command to copy it.', '点击命令即可复制。', '點擊指令即可複製。'],
  ['コマンドの種類', 'Command categories', '命令类别', '指令類別'],
  ['基本コマンド', 'Basics', '基本命令', '基本指令'],
  ['チェスト保護', 'Chest lock', '箱子保护', '箱子保護'],
  ['配信・撮影', 'Streaming', '直播与录像', '直播與錄影', '直播及錄影'],
  ['ハブ（ロビー）へ移動する', 'Go to the hub (lobby)', '前往大厅（Hub）', '前往大廳（Hub）'],
  ['地面に座る', 'Sit down', '坐下', '坐下'],
  ['地面に横になる', 'Lie down', '躺下', '躺下'],
  ['地面を這う', 'Crawl', '趴下爬行', '趴下爬行'],
  ['くるくる回る', 'Spin around', '原地转圈', '原地轉圈'],
  ['ブロックの変更履歴を確認する（CoreProtect インスペクトモードのON/OFF。※一般権限では co i のみ使用可能）',
    'Check a block’s change history (toggles CoreProtect inspect mode. *Regular players can only use co i)',
    '查看方块的变更记录（开关 CoreProtect 检查模式。※一般权限只能使用 co i）',
    '查看方塊的變更紀錄（開關 CoreProtect 檢查模式。※一般權限只能使用 co i）',
    '查看方塊的變更記錄（開關 CoreProtect 檢查模式。※一般權限只可使用 co i）'],
  ['タブの名前の横に出す、ひとこと（つぶやき）を書く画面を開く',
    'Open a screen to write a short status shown next to your name in the tab list',
    '打开编写状态的界面（显示在玩家列表中名字旁边的一句话）',
    '開啟編寫狀態的畫面（顯示在玩家列表中名字旁邊的一句話）',
    '打開編寫狀態的畫面（顯示在玩家列表中名字旁邊的一句話）'],
  ['つぶやきを直接書く（20文字まで。長いものはタブの中を流れる）',
    'Set your status directly (up to 20 characters; long ones scroll in the tab list)',
    '直接设置状态（最多 20 个字，较长的会在玩家列表中滚动显示）',
    '直接設定狀態（最多 20 個字，較長的會在玩家列表中捲動顯示）',
    '直接設定狀態（最多 20 個字，較長的會在玩家列表中滾動顯示）'],
  ['メニューを開く（よく使うコマンドをボタンで実行できる）', 'Open the menu (run common commands with buttons)', '打开菜单（可用按钮执行常用命令）', '開啟選單（可用按鈕執行常用指令）', '打開選單（可用按鈕執行常用命令）'],
  ['ハブや資源ワールドから、メインワールドへ戻る', 'Return to the main world from the hub or a resource world', '从大厅或资源世界返回主世界', '從大廳或資源世界返回主世界'],
  ['資源ワールドへの移動画面を開く', 'Open the resource world travel menu', '打开前往资源世界的界面', '開啟前往資源世界的畫面', '打開前往資源世界的畫面'],
  ['資源ワールド（overworld・nether・end）の前にいた場所へ移動する',
    'Go back to where you were in a resource world (overworld, nether or end)',
    '前往资源世界（overworld、nether、end）中上次所在的位置',
    '前往資源世界（overworld、nether、end）中上次所在的位置'],
  ['サーバーのルールを表示する', 'Show the server rules', '显示服务器规则', '顯示伺服器規則'],
  ['どこからでもエンダーチェストを開く（/ec でも可）', 'Open your ender chest from anywhere (/ec works too)', '随时随地打开末影箱（也可以用 /ec）', '隨時隨地開啟終界箱（也可以用 /ec）', '隨時隨地打開終界箱（也可以用 /ec）'],
  ['エンダーチェストの容量（使える枠の数）を見る', 'Check how many slots your ender chest has', '查看末影箱的容量（可用格数）', '查看終界箱的容量（可用格數）'],
  ['近くの人にだけ届くチャットの距離を確認する', 'Check how far proximity chat reaches', '查看近距离聊天能传达的距离', '查看近距離聊天能傳達的距離'],
  ['名前の一部でプロフィールを探す（オフラインの人も）', 'Search profiles by part of a name (offline players too)', '用名字的一部分搜索个人资料（离线玩家也可以）', '用名字的一部分搜尋個人檔案（離線玩家也可以）'],
  ['つぶやきを消す', 'Clear your status', '清除状态', '清除狀態'],
  ['プロフィール（SNS のリンクや ID）を見る・書く画面を開く',
    'Open the screen to view and edit profiles (social media links and IDs)',
    '打开查看和编辑个人资料（社交平台链接和 ID）的界面',
    '開啟查看及編輯個人檔案（社群平台連結和 ID）的畫面',
    '打開查看及編輯個人檔案（社交平台連結和 ID）的畫面'],
  ['その人のプロフィールを見る（オフラインの人も）', 'View that player’s profile (offline players too)', '查看该玩家的个人资料（离线玩家也可以）', '查看該玩家的個人檔案（離線玩家也可以）'],
  ['配信中であることを表示して、配信の URL も登録する', 'Show that you’re streaming and register your stream URL', '显示直播中并登记直播网址', '顯示直播中並登錄直播網址', '顯示直播中並登記直播網址'],
  ['配信の URL を登録・変更する（配信中のときだけ）', 'Register or change your stream URL (only while streaming)', '登记或更改直播网址（仅限直播中）', '登錄或變更直播網址（僅限直播中）', '登記或更改直播網址（只限直播中）'],
  ['今配信している人の一覧を見て、配信のページを開く', 'See who is streaming now and open their streams', '查看正在直播的人并打开直播页面', '查看正在直播的人並開啟直播頁面', '查看正在直播的人並打開直播頁面'],
  ['ロック操作', 'Locking', '上锁操作', '上鎖操作'],
  ['アクセス管理・権限', 'Access & permissions', '访问管理与权限', '存取管理與權限', '存取管理及權限'],
  ['グループ管理', 'Groups', '组管理', '群組管理'],
  ['モード・その他', 'Modes & more', '模式与其他', '模式與其他', '模式及其他'],
  ['ブロックを private 保護（実行後に対象ブロックをクリック）', 'Protect a block as private (click the target block after running)', '将方块设为 private 保护（执行后点击目标方块）', '將方塊設為 private 保護（執行後點擊目標方塊）'],
  ['誰でも利用可能だが破壊不可なロック', 'A lock anyone can use but no one can break', '任何人都能使用但无法破坏的锁', '任何人都能使用但無法破壞的鎖'],
  ['中身を見せるだけ（アイテム取り出し不可）', 'Display contents only (items can’t be taken out)', '只展示内容（无法取出物品）', '只展示內容（無法取出物品）'],
  ['誰でも投入可能、取り出しは自分のみ', 'Anyone can deposit; only you can withdraw', '任何人都能放入，只有自己能取出', '任何人都能放入，只有自己能取出'],
  ['取り出しのみ許可', 'Allow withdrawals only', '只允许取出', '只允許取出'],
  ['保護を解除（実行後にクリックで適用）', 'Remove protection (click to apply after running)', '解除保护（执行后点击生效）', '解除保護（執行後點擊套用）'],
  ['保護情報（所有者・作成日時・アクセスリスト等）を確認', 'View protection info (owner, creation date, access list, etc.)', '查看保护信息（所有者、创建时间、访问列表等）', '查看保護資訊（擁有者、建立時間、存取清單等）', '查看保護資料（擁有者、建立時間、存取清單等）'],
  ['プレイヤーにアクセス権を追加（実行後にクリックで適用）', 'Give a player access (click to apply after running)', '为玩家添加访问权限（执行后点击生效）', '為玩家新增存取權限（執行後點擊套用）'],
  ['プレイヤーのアクセス権を削除', 'Remove a player’s access', '删除玩家的访问权限', '移除玩家的存取權限'],
  ['ACLに詳細なアクセス権を追加', 'Add detailed access to the ACL', '在 ACL 中添加详细的访问权限', '在 ACL 中新增詳細的存取權限'],
  ['ACLからアクセス権を削除', 'Remove access from the ACL', '从 ACL 中删除访问权限', '從 ACL 中移除存取權限'],
  ['自分の全保護へのアクセスを許可（グローバルトラスト）', 'Allow access to all your protections (global trust)', '允许访问自己的所有保护（全局信任）', '允許存取自己的所有保護（全域信任）', '允許存取自己的所有保護（全局信任）'],
  ['グローバルトラストを解除', 'Remove global trust', '解除全局信任', '解除全域信任', '解除全局信任'],
  ['保護の所有権を別プレイヤーへ譲渡（実行後にクリックで適用）', 'Transfer ownership of a protection to another player (click to apply after running)', '将保护的所有权转让给其他玩家（执行后点击生效）', '將保護的擁有權轉讓給其他玩家（執行後點擊套用）'],
  ['グループを新規作成', 'Create a new group', '新建组', '建立新群組'],
  ['グループにメンバーを追加', 'Add a member to a group', '向组中添加成员', '將成員加入群組'],
  ['グループからメンバーを削除', 'Remove a member from a group', '从组中删除成员', '從群組中移除成員'],
  ['グループのメンバー一覧を表示', 'List a group’s members', '显示组成员列表', '顯示群組成員清單'],
  ['グループを削除', 'Delete a group', '删除组', '刪除群組'],
  ['連続操作モードの ON / OFF 切替', 'Toggle persist mode (keep applying actions) on / off', '切换连续操作模式的开 / 关', '切換連續操作模式的開／關'],
  ['自動保護を一時無効化', 'Temporarily disable auto-protection', '暂时停用自动保护', '暫時停用自動保護'],
  ['操作メッセージを非表示', 'Hide action messages', '隐藏操作提示消息', '隱藏操作提示訊息'],
  ['パスワード保護されたブロックへアクセス', 'Access a password-protected block', '访问受密码保护的方块', '存取受密碼保護的方塊'],
  ['Boltのヘルプを表示', 'Show Bolt help', '显示 Bolt 帮助', '顯示 Bolt 說明'],
  ['指定したコマンドの詳細ヘルプを表示', 'Show detailed help for a command', '显示指定命令的详细帮助', '顯示指定指令的詳細說明'],
  // コマンド内の <…> の部分（コピーされる文字列にも反映される）
  ['<名前>', '<player>', '<玩家名>', '<玩家名稱>'],
  ['<グループ名>', '<group>', '<组名>', '<群組名稱>'],
  ['<パスワード>', '<password>', '<密码>', '<密碼>'],
  ['<ひとこと>', '<message>', '<内容>', '<內容>'],
  ['<ワールド>', '<world>', '<世界>', '<世界>'],
  ['<コマンド名>', '<command>', '<命令名>', '<指令名稱>'],
  ['配信中であることを表示する', 'Show that you’re streaming', '显示自己正在直播', '顯示自己正在直播'],
  ['配信中表示を解除する', 'Remove the streaming indicator', '取消直播中标示', '取消直播中標示'],
  ['動画撮影中であることを表示する', 'Show that you’re recording', '显示自己正在录像', '顯示自己正在錄影'],
  ['動画撮影中表示を解除する', 'Remove the recording indicator', '取消录像中标示', '取消錄影中標示'],
  ['投票サイトの一覧を表示する', 'Show the list of voting sites', '显示投票网站列表', '顯示投票網站清單'],
  ['投票メニューをGUI画面で開く', 'Open the voting menu as a GUI', '以 GUI 界面打开投票菜单', '以 GUI 介面開啟投票選單', '以 GUI 介面打開投票選單'],
  ['投票ショップを開き、獲得ポイントをアイテムと交換する', 'Open the vote shop and trade your points for items', '打开投票商店，用获得的点数兑换物品', '開啟投票商店，用獲得的點數兌換物品', '打開投票商店，用獲得的積分換領物品'],
  ['/vote shop の省略形', 'Short for /vote shop', '/vote shop 的简写', '/vote shop 的簡寫'],
  ['自分の合計投票数を確認する', 'Check your total votes', '查看自己的总投票数', '查看自己的總投票數'],
  ['次に投票できるまでの待ち時間を確認する', 'Check how long until you can vote again', '查看距离下次可投票的等待时间', '查看距離下次可投票的等待時間'],
  ['最後に投票した日時を確認する', 'Check when you last voted', '查看最后一次投票的时间', '查看最後一次投票的時間'],
  ['トップ投票者ランキングを表示する', 'Show the top voters ranking', '显示投票排行榜', '顯示投票排行榜'],
  ['連続投票記録を確認する', 'Check your voting streak', '查看连续投票记录', '查看連續投票紀錄', '查看連續投票記錄'],
  ['過去の自己ベスト投票記録を確認する', 'Check your personal best voting record', '查看个人最佳投票记录', '查看個人最佳投票紀錄', '查看個人最佳投票記錄'],
  ['本日投票したプレイヤー一覧を確認する', 'See who voted today', '查看今天投票的玩家列表', '查看今天投票的玩家清單'],
  ['投票関連コマンドのヘルプを表示する', 'Show help for vote commands', '显示投票相关命令的帮助', '顯示投票相關指令的說明'],
  ['MODについて', 'About mods', '关于模组', '關於模組'],
  ['必須MOD以外で許可を希望するMODはDiscordの <b>ご希望・質問・提案</b> チャンネルまでご連絡ください。許可なしMODの使用は自己責任です。',
    'To request approval for a mod other than the required one, contact us in the <b>ご希望・質問・提案</b> (requests, questions & suggestions) channel on Discord. Using unapproved mods is at your own risk.',
    '如果希望使用必需模组以外的模组，请在 Discord 的 <b>ご希望・質問・提案</b>（希望、问题、建议）频道联系我们。使用未经许可的模组须自行承担风险。',
    '如果希望使用必要模組以外的模組，請在 Discord 的 <b>ご希望・質問・提案</b>（希望、問題、建議）頻道聯絡我們。使用未經許可的模組須自行承擔風險。',
    '如果希望使用必要模組以外的模組，請在 Discord 的 <b>ご希望・質問・提案</b>（希望、問題、建議）頻道聯絡我們。使用未經許可的模組，後果自負。'],
  ['使用禁止MOD', 'Banned mods', '禁止使用的模组', '禁止使用的模組'],

  // ── 投票 ──
  ['投票サイト | VoiceMC', 'Voting Sites | VoiceMC', '投票网站 | VoiceMC', '投票網站 | VoiceMC'],
  ['VoiceMCサーバーの投票サイト一覧。投票してポイントを貯め、特典と交換しよう。',
    'Voting sites for the VoiceMC server. Vote to earn points and trade them for rewards.',
    'VoiceMC 服务器的投票网站一览。投票累积点数，兑换奖励吧。',
    'VoiceMC 伺服器的投票網站一覽。投票累積點數，兌換獎勵吧。',
    'VoiceMC 伺服器的投票網站一覽。投票累積積分，換領獎賞吧。'],
  ['投票サイト', 'Voting sites', '投票网站', '投票網站'],
  ['以下のサイトに<b>投票するごとにポイントがもらえます</b>。', '<b>You earn points every time you vote</b> on the sites below.', '每次在以下网站<b>投票都能获得点数</b>。', '每次在以下網站<b>投票都能獲得點數</b>。', '每次在以下網站<b>投票都可獲得積分</b>。'],
  ['ボタンひとつで、投票サイトをまとめて新しいタブで開けます。',
    'Open all the voting sites in new tabs with a single button.',
    '一键在新标签页中打开所有投票网站。',
    '一鍵在新分頁中開啟所有投票網站。',
    '一按即可在新分頁中打開所有投票網站。'],
  ['すべて開く', 'Open all', '全部打开', '全部開啟', '全部打開'],
  ['次を開く（あと {n}）', 'Open next ({n} left)', '打开下一个（还剩 {n} 个）', '開啟下一個（還剩 {n} 個）', '打開下一個（尚餘 {n} 個）'],
  ['投票サイトを開きました', 'Voting sites opened', '已打开投票网站', '已開啟投票網站', '已打開投票網站'],
  ['{n} 件のサイトを新しいタブで開きました。', 'Opened {n} sites in new tabs.', '已在新标签页中打开 {n} 个网站。', '已在新分頁中開啟 {n} 個網站。', '已在新分頁中打開 {n} 個網站。'],
  ['ブラウザが 2 つ目以降のタブを止めました。ボタンを押すたびに次のサイトが開きます。アドレスバーに出るアイコンから、このサイトのポップアップを「常に許可」にすると、次からはまとめて開けます。',
    'Your browser blocked the extra tabs. Each press of the button now opens the next site. To open them all at once next time, allow pop-ups for this site from the icon in the address bar.',
    '浏览器拦截了第二个及之后的标签页。现在每按一次按钮就会打开下一个网站。在地址栏出现的图标中将本站的弹出窗口设为“始终允许”，下次就能一次全部打开。',
    '瀏覽器封鎖了第二個以後的分頁。現在每按一次按鈕就會開啟下一個網站。從網址列出現的圖示將本站的彈出式視窗設為「一律允許」，下次就能一次全部開啟。',
    '瀏覽器封鎖了第二個以後的分頁。現在每按一次按鈕就會打開下一個網站。從網址列出現的圖示將本站的彈出式視窗設為「一律允許」，下次就能一次過全部打開。'],
  ['Minecraftサーバー検索ポータル。24時間ごとに1回投票できます。',
    'A Minecraft server search portal. You can vote once every 24 hours.',
    'Minecraft 服务器搜索门户网站。每 24 小时可投票一次。',
    'Minecraft 伺服器搜尋入口網站。每 24 小時可投票一次。'],
  ['Minecraftサーバー掲示板。24時間ごとに1回投票できます。',
    'A Minecraft server listing board. You can vote once every 24 hours.',
    'Minecraft 服务器公告板。每 24 小时可投票一次。',
    'Minecraft 伺服器佈告欄。每 24 小時可投票一次。',
    'Minecraft 伺服器告示板。每 24 小時可投票一次。'],
  ['Minecraftサーバー掲載サイト。1日1回（毎日リセット）。Google などのアカウントでのログインが必要です。',
    'A Minecraft server listing site. Once a day (resets daily). You need to log in with an account such as Google.',
    'Minecraft 服务器收录网站。每天一次（每日重置）。需要使用 Google 等账号登录。',
    'Minecraft 伺服器收錄網站。每天一次（每日重置）。需要使用 Google 等帳號登入。',
    'Minecraft 伺服器收錄網站。每日一次（每日重設）。需要使用 Google 等帳戶登入。'],
  ['+1pt / 毎日', '+1pt / daily', '+1pt / 每天', '+1pt / 每天', '+1pt / 每日'],
  ['日本のMinecraftサーバーリスト。メールアドレスで登録したアカウントでのログインが必要です。',
    'A Japanese Minecraft server list. You need to log in with an account registered by email.',
    '日本 Minecraft 服务器列表网站。需要登录使用电子邮箱注册的账号。',
    '日本 Minecraft 伺服器列表網站。需要登入以電子郵件註冊的帳號。',
    '日本 Minecraft 伺服器列表網站。需要登入以電郵登記的帳戶。'],
  ['Java版・統合版対応のMinecraftサーバーリスト。1日1回投票できます。Minecraftアカウントの連携が必要です。',
    'A Minecraft server list for Java and Bedrock Edition. You can vote once a day. You need to link your Minecraft account.',
    '支持 Java 版和基岩版的 Minecraft 服务器列表。每天可投票一次。需要绑定 Minecraft 账号。',
    '支援 Java 版與基岩版的 Minecraft 伺服器列表。每天可投票一次。需要連結 Minecraft 帳號。',
    '支援 Java 版及基岩版的 Minecraft 伺服器列表。每日可投票一次。需要連結 Minecraft 帳戶。'],
  ['海外のMinecraftサーバーランキング。Minecraftのユーザー名を入れて投票します。',
    'An international Minecraft server ranking. Enter your Minecraft username to vote.',
    '海外的 Minecraft 服务器排行榜。输入 Minecraft 用户名即可投票。',
    '海外的 Minecraft 伺服器排行榜。輸入 Minecraft 使用者名稱即可投票。',
    '海外的 Minecraft 伺服器排行榜。輸入 Minecraft 用戶名稱即可投票。'],
  ['海外の大手Minecraftサーバーリスト。1日1回投票できます（日本時間の朝9時にリセット）。',
    'A major international Minecraft server list. You can vote once a day (resets at 9:00 JST).',
    '海外大型 Minecraft 服务器列表。每天可投票一次（日本时间早上 9 点重置）。',
    '海外大型 Minecraft 伺服器列表。每天可投票一次（日本時間早上 9 點重置）。',
    '海外大型 Minecraft 伺服器列表。每日可投票一次（日本時間上午 9 時重設）。'],
  ['投票する', 'Vote', '去投票', '去投票'],
  ['投票の流れ', 'How voting works', '投票流程', '投票流程'],
  ['サイトを開く', 'Open a site', '打开网站', '開啟網站', '打開網站'],
  ['上記の投票サイトから好きなページを開きます。', 'Open any of the voting sites above.', '从上方的投票网站中任选一个打开。', '從上方的投票網站中任選一個開啟。', '從上方的投票網站中任選一個打開。'],
  ['各サイトの投票ボタンを押して、VoiceMCに投票します。', 'Press the vote button on the site to vote for VoiceMC.', '按下网站上的投票按钮，为 VoiceMC 投票。', '按下網站上的投票按鈕，為 VoiceMC 投票。'],
  ['ポイントGET', 'Get points', '获得点数', '獲得點數', '獲得積分'],
  ['投票が完了すると、<b>各サイトで +1ポイント</b>もらえます。', 'Once your vote goes through, you get <b>+1 point per site</b>.', '投票完成后，<b>每个网站可获得 +1 点</b>。', '投票完成後，<b>每個網站可獲得 +1 點</b>。', '投票完成後，<b>每個網站可獲得 +1 積分</b>。'],
  ['特典と交換', 'Redeem rewards', '兑换奖励', '兌換獎勵', '換領獎賞'],
  ['ゲーム内で<code class="kbd">/vote shop</code>を開き、ポイントと交換します。',
    'Open <code class="kbd">/vote shop</code> in-game and trade in your points.',
    '在游戏内打开 <code class="kbd">/vote shop</code>，用点数兑换。',
    '在遊戲內開啟 <code class="kbd">/vote shop</code>，用點數兌換。',
    '在遊戲內打開 <code class="kbd">/vote shop</code>，用積分換領。'],
  ['投票ポイント', 'Vote points', '投票点数', '投票點數', '投票積分'],
  ['1サイト投票あたり', 'Per site, per vote', '每个网站每次投票', '每個網站每次投票'],
  ['投票のクールタイム', 'Vote cooldown', '投票冷却时间', '投票冷卻時間'],
  ['1日の最大獲得数', 'Max per day', '每日最多可获得', '每日最多可獲得'],
  ['<code class="kbd">/vote shop</code> でポイントと特典アイテムを交換できます。ポイントはゲーム内で確認できます。',
    'Trade points for reward items with <code class="kbd">/vote shop</code>. You can check your points in-game.',
    '使用 <code class="kbd">/vote shop</code> 可以用点数兑换奖励物品。点数可在游戏内查看。',
    '使用 <code class="kbd">/vote shop</code> 可以用點數兌換獎勵物品。點數可在遊戲內查看。',
    '使用 <code class="kbd">/vote shop</code> 可以用積分換領獎賞物品。積分可在遊戲內查看。'],
  ['エンダーチェスト +1枠', 'Ender chest +1 slot', '末影箱 +1 格', '終界箱 +1 格'],
  ['<b>70ポイント</b>で交換できます', 'Redeem for <b>70 points</b>', '可用 <b>70 点</b>兑换', '可用 <b>70 點</b>兌換', '可用 <b>70 積分</b>換領'],
  ['投票ショップの使い方', 'Using the vote shop', '投票商店使用方法', '投票商店使用方式', '投票商店使用方法'],
  ['貯めたポイントはゲーム内の投票ショップで好きな特典と交換できます。', 'Trade the points you’ve saved for rewards of your choice in the in-game vote shop.', '累积的点数可以在游戏内的投票商店兑换喜欢的奖励。', '累積的點數可以在遊戲內的投票商店兌換喜歡的獎勵。', '累積的積分可以在遊戲內的投票商店換領喜歡的獎賞。'],
  ['開き方', 'How to open', '打开方式', '開啟方式', '打開方法'],
  ['購入例', 'Example', '购买示例', '購買範例', '購買例子'],
  ['<b>70ポイント</b>で /voteshop から購入可能（何回でも買えます。最大135枠まで）',
    'Buy from /voteshop for <b>70 points</b> (as many times as you like, up to 135 slots)',
    '可在 /voteshop 用 <b>70 点</b>购买（可以买很多次，最多 135 格）',
    '可在 /voteshop 用 <b>70 點</b>購買（可以買很多次，最多 135 格）',
    '可在 /voteshop 用 <b>70 積分</b>購買（可以買很多次，最多 135 格）'],
  ['メニュー（<code class="kbd">/menu</code>）の「投票」からも開けます。',
    'You can also open it from “Vote” in the menu (<code class="kbd">/menu</code>).',
    '也可以从菜单（<code class="kbd">/menu</code>）的“投票”打开。',
    '也可以從選單（<code class="kbd">/menu</code>）的「投票」開啟。',
    '也可以從選單（<code class="kbd">/menu</code>）的「投票」打開。'],
  ['確認できること', 'What you can check', '可以查看的内容', '可以查看的內容'],
  ['詳しいコマンドは<a href="https://wiki.vcmc.jp/?p=%E6%8A%95%E7%A5%A8" target="_blank" rel="noopener">Wiki の「投票」</a>をご覧ください。', 'See <a href="https://wiki.vcmc.jp/?p=%E6%8A%95%E7%A5%A8" target="_blank" rel="noopener">"Vote" on the Wiki</a> for more commands (in Japanese).', '更多命令请参阅<a href="https://wiki.vcmc.jp/?p=%E6%8A%95%E7%A5%A8" target="_blank" rel="noopener">Wiki 的「投票」页面</a>（日语）。', '更多指令請參閱<a href="https://wiki.vcmc.jp/?p=%E6%8A%95%E7%A5%A8" target="_blank" rel="noopener">Wiki 的「投票」頁面</a>（日語）。'],
  ['注意事項', 'Notes', '注意事项', '注意事項'],
  ['投票は各サイトで24時間に1回までです。', 'You can vote once every 24 hours on each site.', '每个网站每 24 小时只能投票一次。', '每個網站每 24 小時只能投票一次。'],
  ['投票後、ポイントが反映されない場合は時間を置いてから再度確認してください。', 'If your points don’t show up after voting, wait a while and check again.', '投票后若点数未到账，请稍等一段时间再确认。', '投票後若點數未入帳，請稍待一段時間再確認。', '投票後如積分未有更新，請稍後再查看。'],
  ['不正な手段での投票は禁止です。', 'Voting by unfair means is prohibited.', '禁止以不正当手段投票。', '禁止以不正當手段投票。'],

  // ── 404 ──
  ['お探しのページは見つかりませんでした。VoiceMCの公式サイトへ戻ってください。', 'The page you were looking for couldn’t be found. Please head back to the VoiceMC website.', '找不到您要找的页面。请返回 VoiceMC 官方网站。', '找不到您要找的頁面。請返回 VoiceMC 官方網站。'],
  ['このページは存在しません', 'This page doesn’t exist', '此页面不存在', '此頁面不存在'],
  ['お探しのページが見つかりませんでした。URLが正しくないか、ページが移動・削除された可能性があります。',
    'We couldn’t find the page you were looking for. The URL may be wrong, or the page may have been moved or deleted.',
    '找不到您要找的页面。可能是网址有误，或页面已被移动或删除。',
    '找不到您要找的頁面。可能是網址有誤，或頁面已被移動或刪除。'],
  ['リスポーン（トップページへ戻る）', 'Respawn (back to home)', '重生（返回首页）', '重生（返回首頁）'],

  // ── 必須 Mod（トップページ。Mac・Linux の注意はスクリーンのページでも使う） ──
  ['<b>Simple Voice Chat</b> などの<a href="#mods">必須 Mod</a>を入れてサーバーに接続。ゲーム内でマイクの設定をすれば準備完了です。', 'Install the <a href="#mods">required mods</a>, including <b>Simple Voice Chat</b>, and connect to the server. Set up your mic in-game and you’re ready to go.', '安装 <b>Simple Voice Chat</b> 等<a href="#mods">必需模组</a>后连接服务器。在游戏内设置好麦克风就准备就绪了。', '安裝 <b>Simple Voice Chat</b> 等<a href="#mods">必要模組</a>後連線到伺服器。在遊戲內設定好麥克風就準備完成了。', '安裝 <b>Simple Voice Chat</b> 等<a href="#mods">必需模組</a>後連接伺服器。在遊戲內設定好咪高峰就準備完成了。'],
  ['必須 Mod を見る', 'See required mods', '查看必需模组', '查看必要模組', '查看必需模組'],
  ['必須 Mod', 'Required mods', '必需模组', '必要模組', '必需模組'],
  ['VoiceMC で遊ぶときは、下の 4 つを入れてください（Minecraft Java 版 26.3）。VoiceMC Mod が入っていないときや古いときは、サーバーに入ったときにお知らせが表示されます。', 'To play on VoiceMC, install the four below (Minecraft Java Edition 26.3). If the VoiceMC Mod is missing or out of date, you’ll get a notice when you join.', '在 VoiceMC 游玩时，请安装下面四项（Minecraft Java 版 26.3）。如果没有安装 VoiceMC Mod 或版本过旧，进入服务器时会收到提示。', '在 VoiceMC 遊玩時，請安裝下面四項（Minecraft Java 版 26.3）。如果沒有安裝 VoiceMC Mod 或版本過舊，進入伺服器時會收到提示。'],
  ['Mod を動かすための土台です。Minecraft 26.3 に導入します。', 'The base that runs mods. Install it for Minecraft 26.3.', '运行模组所需的基础。请为 Minecraft 26.3 安装。', '執行模組所需的基礎。請安裝到 Minecraft 26.3。'],
  ['Fabric のサイトを開く', 'Open the Fabric site', '打开 Fabric 网站', '開啟 Fabric 網站'],
  ['近くの人と声で話すための Mod です。26.3 の Fabric 版を選んでください。', 'Lets you talk by voice with players nearby. Choose the Fabric version for 26.3.', '用来和附近的人语音交谈的模组。请选择 26.3 的 Fabric 版。', '用來和附近的人語音交談的模組。請選擇 26.3 的 Fabric 版。'],
  ['ゲームの中のスクリーンで YouTube をみんなで見たり、配信モード・スクショモードを使ったりするための Mod です。', 'Lets you watch YouTube together on the in-game screens, and adds stream mode and screenshot mode.', '用来在游戏内的屏幕上一起看 YouTube，还可以使用直播模式和截图模式的模组。', '用來在遊戲內的螢幕上一起看 YouTube，還可以使用直播模式和截圖模式的模組。'],
  ['紹介サイトを見る', 'See the Mod site', '查看介绍网站', '查看介紹網站'],
  ['VoiceMC Mod の機能は、<a href="https://mod.vcmc.jp/" target="_blank" rel="noopener">紹介サイト</a>で詳しく紹介しています。', 'See the <a href="https://mod.vcmc.jp/" target="_blank" rel="noopener">Mod site</a> for everything VoiceMC Mod can do.', '<a href="https://mod.vcmc.jp/" target="_blank" rel="noopener">介绍网站</a>详细介绍了 VoiceMC Mod 的功能。', '<a href="https://mod.vcmc.jp/" target="_blank" rel="noopener">介紹網站</a>詳細介紹了 VoiceMC Mod 的功能。'],
  ['導入方法を見る', 'How to install', '查看安装方法', '查看安裝方式', '查看安裝方法'],
  ['Mac・Linux の人へ', 'For Mac and Linux users', '致 Mac・Linux 用户', '給 Mac・Linux 使用者'],
  ['VoiceMC Mod は Windows で動作を確認しています。Mac・Linux でも動くように作っていますが、まだ検証できていないため、不具合があるかもしれません。', 'The VoiceMC Mod has been tested on Windows. It is built to work on Mac and Linux too, but we haven’t been able to test it there yet, so there may be bugs.', 'VoiceMC Mod 已在 Windows 上确认可以运行。它也按照能在 Mac・Linux 上运行的方式制作，但尚未经过测试，可能存在问题。', 'VoiceMC Mod 已在 Windows 上確認可以運作。它也依照能在 Mac・Linux 上運作的方式製作，但尚未經過測試，可能會有問題。'],
  ['不具合を見つけたら、<a href="https://discord.vcmc.jp" target="_blank" rel="noopener">公式 Discord</a> で運営に DM で知らせてください（使っている OS と、起きたことを書いてください）。', 'If you find a bug, please DM the staff on our <a href="https://discord.vcmc.jp" target="_blank" rel="noopener">official Discord</a> (tell us your OS and what happened).', '如果发现问题，请在<a href="https://discord.vcmc.jp" target="_blank" rel="noopener">官方 Discord</a> 私信管理员（请写明你使用的系统和发生了什么）。', '如果發現問題，請在<a href="https://discord.vcmc.jp" target="_blank" rel="noopener">官方 Discord</a> 私訊管理員（請寫明你使用的作業系統和發生了什麼）。', '如果發現問題，請在<a href="https://discord.vcmc.jp" target="_blank" rel="noopener">官方 Discord</a> 私訊管理員（請寫明你使用的作業系統和發生了甚麼）。'],

  // ── スクリーンの Mod（screen.html） ──
  ['YouTube をみんなで見る Mod | VoiceMC', 'Watch YouTube together – mod | VoiceMC', '一起看 YouTube 的模组 | VoiceMC', '一起看 YouTube 的模組 | VoiceMC'],
  ['Modrinth で開く', 'Open on Modrinth', '在 Modrinth 打开', '在 Modrinth 開啟'],
  ['スクリーンの Mod', 'Screen mod', '屏幕模组', '螢幕模組'],
  ['YouTube をみんなで見る', 'Watch YouTube together', '一起看 YouTube', '一起看 YouTube'],
  ['VoiceMC のスクリーンで YouTube を見るための、無料の Mod です（Minecraft 26.3・Fabric）。', 'A free mod for watching YouTube on the screens in VoiceMC (Minecraft 26.3, Fabric).', '用来在 VoiceMC 的屏幕上观看 YouTube 的免费模组（Minecraft 26.3、Fabric）。', '用來在 VoiceMC 的螢幕上觀看 YouTube 的免費模組（Minecraft 26.3、Fabric）。'],
  ['ゲームの中の映画館（/theater）と、自分だけのプライベートシアター（/room）で使えます。', 'Use it in the in-game movie theater (/theater) and in your own private theater (/room).', '可在游戏内的电影院（/theater）和自己的私人影院（/room）中使用。', '可在遊戲內的電影院（/theater）和自己的私人影院（/room）中使用。'],
  ['VoiceMC が作った Mod です。スクリーンのほか、配信モード・スクショモード・不具合の報告や、メニュー・プロフィールなどの見やすい画面も備えています。Rinku（ゲーム内に Web ページを表示する Mod）も同梱しています。別途 Fabric API が必要です。', 'The mod made by VoiceMC. Besides the screens, it has stream mode, screenshot mode, bug reports and easier-to-use screens for the menu, profiles and more. Rinku (a mod that shows web pages in the game) is built in. You also need Fabric API.', 'VoiceMC 制作的模组。除了屏幕，还有直播模式、截图模式、问题回报，以及菜单、个人资料等更易用的界面。内置了 Rinku（在游戏内显示网页的模组）。另外还需要 Fabric API。', 'VoiceMC 製作的模組。除了螢幕，還有直播模式、截圖模式、問題回報，以及選單、個人資料等更易用的畫面。內建 Rinku（在遊戲內顯示網頁的模組）。另外還需要 Fabric API。', 'VoiceMC 製作的模組。除了屏幕，還有直播模式、截圖模式、問題回報，以及選單、個人資料等更易用的畫面。內置 Rinku（在遊戲內顯示網頁的模組）。另外還需要 Fabric API。'],
  ['ダウンロード', 'Download', '下载', '下載'],
  ['必須', 'Required', '必需', '必需'],
  ['Fabric の Mod の多くが使う、共通の Mod です。26.3 用を選んでください。', 'A shared library used by most Fabric mods. Choose the one for 26.3.', '多数 Fabric 模组都会用到的通用模组。请选择 26.3 版。', '多數 Fabric 模組都會用到的通用模組。請選擇 26.3 版。'],
  ['導入方法', 'How to install', '安装方法', '安裝方式', '安裝方法'],
  ['Fabric を導入する', 'Install Fabric', '安装 Fabric', '安裝 Fabric'],
  ['<a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> を Minecraft 26.3 に導入します。', 'Install <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a> for Minecraft 26.3.', '为 Minecraft 26.3 安装 <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a>。', '為 Minecraft 26.3 安裝 <a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener">Fabric Loader</a>。'],
  ['2 つの Mod を入れる', 'Add the two mods', '放入两个模组', '放入兩個模組'],
  ['上の 2 つのファイルを <code class="kbd">mods</code> フォルダに入れます。前のバージョン（vcmc-screen-mod の jar）は削除してください。Rinku を別に入れる必要はありません（すでに入れていても問題ありません）。', 'Put the two files above in your <code class="kbd">mods</code> folder, and delete the old version (the vcmc-screen-mod jar). You don’t need to add Rinku separately (it’s fine if you already have it).', '把上面两个文件放进 <code class="kbd">mods</code> 文件夹，并删除旧版本（vcmc-screen-mod 的 jar）。不需要另外安装 Rinku（之前已安装也没关系）。', '把上面兩個檔案放進 <code class="kbd">mods</code> 資料夾，並刪除舊版本（vcmc-screen-mod 的 jar）。不需要另外安裝 Rinku（之前已安裝也沒關係）。'],
  ['初めて見るとき', 'The first time you watch', '第一次观看时', '第一次觀看時'],
  ['初めてスクリーンを見るとき、ブラウザの部品（約 180MB）をダウンロードするか確認されます。ダウンロードはバックグラウンドで行われるので、遊びながら待てます。', 'The first time you watch a screen, you’ll be asked whether to download the browser files (about 180 MB). The download runs in the background, so you can keep playing while you wait.', '第一次观看屏幕时，会询问是否下载浏览器组件（约 180MB）。下载在后台进行，可以边玩边等。', '第一次觀看螢幕時，會詢問是否下載瀏覽器元件（約 180MB）。下載在背景進行，可以邊玩邊等。'],
  ['スクリーンを見る', 'Watch a screen', '观看屏幕', '觀看螢幕'],
  ['スクリーンを右クリックするか、見ながら <code class="kbd">K</code> キーを押すと、操作画面が開きます。', 'Right-click a screen, or look at it and press <code class="kbd">K</code>, to open the controls.', '右键点击屏幕，或看着屏幕按 <code class="kbd">K</code> 键，即可打开操作界面。', '對螢幕按右鍵，或看著螢幕按 <code class="kbd">K</code> 鍵，即可開啟操作介面。'],
  ['自分に合わせる', 'Make it yours', '按喜好设置', '依喜好設定'],
  ['スクリーンを見ていないときに <code class="kbd">K</code> キーを押すと、VoiceMC の設定（配信モード・名札の表示・画面の隅の表示・通知・不具合の報告）が開きます。音量の上限や、どのスクリーンを再生するかは、その中の［スクリーンの設定…］で設定できます。', 'Press <code class="kbd">K</code> while not looking at a screen to open the VoiceMC settings (stream mode, name tags, corner info, bug reports). Set a volume limit and choose whose screens to show under “Screen settings…”.', '没有看着屏幕时按 <code class="kbd">K</code> 键，会打开 VoiceMC 的设置（直播模式、名牌显示方式、角落信息、问题回报）。音量上限以及显示谁的屏幕，可以在其中的“屏幕设置…”里设置。', '沒有看著螢幕時按 <code class="kbd">K</code> 鍵，會開啟 VoiceMC 的設定（直播模式、名牌顯示方式、角落資訊、問題回報）。音量上限以及顯示誰的螢幕，可以在其中的「螢幕設定…」裡設定。'],
  ['YouTube の配信を見る', 'Watch YouTube live streams', '观看 YouTube 直播', '觀看 YouTube 直播'],
  ['ライブ配信を見るには、設定で「配信を Edge で再生」（Chrome の場合もあります）をオンにします。PC にインストールされている Edge か Chrome を、画面に表示せずに使います。', 'To watch live streams, turn on the live stream option in the settings. It uses the Edge or Chrome on your PC without opening a window.', '观看直播需要在设置中开启直播选项。它会使用电脑上的 Edge 或 Chrome，不会打开窗口。', '觀看直播需要在設定中開啟直播選項。它會使用電腦上的 Edge 或 Chrome，不會開啟視窗。'],
  ['「配信を Edge で再生」（Chrome の場合もあります）をオンにしたときに使う Edge・Chrome のデータ（Cookie など）は、ゲームのフォルダに分けて保存します。普段のブラウザのログイン情報や履歴は使いません。', 'With the live stream option on, Edge or Chrome data such as cookies is kept separately in your game folder. Your usual browser logins and history are not used.', '开启直播选项时，Edge 或 Chrome 的数据（Cookie 等）会单独保存在游戏文件夹中，不会使用你平时的浏览器登录信息和历史记录。', '開啟直播選項時，Edge 或 Chrome 的資料（Cookie 等）會單獨保存在遊戲資料夾中，不會使用你平時的瀏覽器登入資訊和歷史記錄。'],
  ['情報の扱いと利用条件', 'Privacy and license', '信息处理与使用条件', '資訊處理與使用條件'],
  ['使う前に読んでください', 'Please read before using', '使用前请阅读', '使用前請閱讀'],
  ['この Mod は YouTube API サービス（公式の埋め込みプレーヤー）を使用します。使用すると、<a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube の利用規約</a>に同意したものとみなされます。', 'This mod uses YouTube API Services (the official embedded player). By using it, you agree to the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube Terms of Service</a>.', '本模组使用 YouTube API 服务（官方嵌入播放器）。使用即表示你同意 <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube 服务条款</a>。', '本模組使用 YouTube API 服務（官方嵌入播放器）。使用即表示你同意 <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube 服務條款</a>。'],
  ['映像を見ると、IP アドレス・視聴した動画・Cookie などが YouTube（Google）に送信され、<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google のプライバシーポリシー</a>に従って扱われます。広告が表示されることもあります。', 'When you watch, data such as your IP address, the videos you watch and cookies is sent to YouTube (Google) and handled under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>. Ads may appear.', '观看时，IP 地址、观看的视频和 Cookie 等会发送给 YouTube（Google），并按照 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google 隐私政策</a>处理。可能会出现广告。', '觀看時，IP 位址、觀看的影片和 Cookie 等會傳送給 YouTube（Google），並依照 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google 隱私權政策</a>處理。可能會出現廣告。'],
  ['この Mod がサーバーに送信するのは、スクリーンの操作、動画の長さ、Mod のバージョン、配信モードのオン・オフ、メニューなどの画面で押したボタン、持ち主の表示のために照準を合わせたブロック・生き物の位置と、自分で送信したもの（不具合の報告：説明・PC の環境・ゲームのログの末尾。チャットは含めず、フォルダ名と IP アドレスは伏せます。投稿を選んだスクショとコメント）だけです。サーバーには、誰がどの動画を再生したかの記録が残ります。新しいバージョンがあるかを確認するため、公式サイト（www.vcmc.jp）の Mod の情報を読み込みます。', 'The mod sends the server only your screen controls, the length of the video, the mod version, whether stream mode is on, the buttons you press in the menu and other screens, the position of the block or creature under your crosshair (for the owner display), and anything you choose to send (bug reports with your description, your PC setup and the end of the game log, with chat left out and folder names and IP addresses masked; screenshots you choose to post, with your comment). The server keeps a log of who played which video. To check for a new version, the mod reads the mod information on the official site (www.vcmc.jp).', '本模组只向服务器发送屏幕操作、视频长度、模组版本、直播模式的开关状态、在菜单等界面中按下的按钮、为显示主人而对准的方块或生物的位置，以及你自己选择发送的内容（问题回报：说明、电脑环境和游戏日志的末尾，不含聊天内容，文件夹名称和 IP 地址会被隐藏；你选择发布的截图和附言）。服务器会记录谁播放了哪个视频。为了检查新版本，模组会读取官网（www.vcmc.jp）上的模组信息。', '本模組只向伺服器傳送螢幕操作、影片長度、模組版本、直播模式的開關狀態、在選單等畫面中按下的按鈕、為顯示主人而對準的方塊或生物的位置，以及你自己選擇傳送的內容（問題回報：說明、電腦環境和遊戲記錄的結尾，不含聊天內容，資料夾名稱和 IP 位址會被隱藏；你選擇發布的截圖和附言）。伺服器會記錄誰播放了哪部影片。為了檢查新版本，模組會讀取官網（www.vcmc.jp）上的模組資訊。'],
  ['だれでも無料で使えます。ファイルの再配布（Modpack への収録を含む）はできないため、このページのリンクで紹介してください。', 'Free for anyone to use. Please don’t redistribute the file (including in modpacks); link to this page instead.', '任何人都可以免费使用。请勿再次分发文件（包括放入整合包），请分享本页链接。', '任何人都可以免費使用。請勿再次散布檔案（包括放入模組包），請分享本頁連結。'],
  ['このファイルには、Keksuccino さんたちの Rinku（LGPL-2.1-or-later）を、改変せずに同梱しています。ライセンスと<a href="https://github.com/Keksuccino/Rinku" target="_blank" rel="noopener">ソース</a>の場所は、ファイルの中の THIRD_PARTY_NOTICES.txt に書いてあります。新しい Rinku を別に入れると、そちらが使われます。Fabric API（Apache-2.0）は同梱していません。', 'This file includes Rinku (LGPL-2.1-or-later) by Keksuccino and others, unmodified. Its license and where to get the <a href="https://github.com/Keksuccino/Rinku" target="_blank" rel="noopener">source</a> are in THIRD_PARTY_NOTICES.txt inside the file. If you add a newer Rinku separately, that one is used. Fabric API (Apache-2.0) is not included.', '此文件未经修改地包含了 Keksuccino 等人的 Rinku（LGPL-2.1-or-later）。许可证和<a href="https://github.com/Keksuccino/Rinku" target="_blank" rel="noopener">源代码</a>的位置写在文件内的 THIRD_PARTY_NOTICES.txt 中。如果另外安装较新的 Rinku，则会使用那个版本。不包含 Fabric API（Apache-2.0）。', '此檔案未經修改地包含了 Keksuccino 等人的 Rinku（LGPL-2.1-or-later）。授權條款和<a href="https://github.com/Keksuccino/Rinku" target="_blank" rel="noopener">原始碼</a>的位置寫在檔案內的 THIRD_PARTY_NOTICES.txt。如果另外安裝較新的 Rinku，則會使用那個版本。不包含 Fabric API（Apache-2.0）。'],
  ['Minecraft の公式製品ではありません。Mojang・Microsoft・YouTube・Google とは関係ありません。', 'Not an official Minecraft product. Not approved by or associated with Mojang, Microsoft, YouTube or Google.', '并非 Minecraft 官方产品，与 Mojang、Microsoft、YouTube、Google 无关。', '並非 Minecraft 官方產品，與 Mojang、Microsoft、YouTube、Google 無關。'],
  ['困ったときは、公式 Discord で質問してください。', 'If you need help, ask on our official Discord.', '遇到问题时，请在官方 Discord 提问。', '遇到問題時，請在官方 Discord 提問。', '遇到問題時，請在官方 Discord 發問。'],
];

(function () {
  'use strict';
  var root = document.documentElement;
  var lang = window.vcmcLang || 'ja';
  var column = { en: 1, 'zh-CN': 2, 'zh-TW': 3, 'zh-HK': 4 }[lang];
  var norm = function (s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  var fill = function (s, vars) {
    return vars ? String(s).replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; }) : s;
  };

  // 日本語の文 → 選択中の言語の文
  var map = null;
  if (column) {
    map = Object.create(null);
    window.VCMC_I18N_ROWS.forEach(function (row) {
      var text = row[column] != null ? row[column] : (column === 4 ? row[3] : null);
      if (row[0] && text != null) map[norm(row[0])] = text;
    });
  }
  var lookup = function (s) { var k = norm(s); return k && map ? map[k] : undefined; };

  // ページ内のスクリプトから使う翻訳関数（例：vcmcT('スクリーンショット {n} を拡大表示', { n: 1 })）
  window.vcmcT = function (s, vars) {
    var t = lookup(s);
    return fill(t != null ? t : s, vars);
  };

  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1 };

  function translatePage() {
    var t = lookup(document.title);
    if (t != null) document.title = t;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && (t = lookup(meta.getAttribute('content'))) != null) meta.setAttribute('content', t);

    // 1) 要素の中身がまるごと表の文と一致するもの（<b> や <a> を含む文）
    var els = document.body.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (SKIP[el.tagName] || !el.isConnected) continue;
      var html = el.innerHTML;
      if (!html || html.length > 1500) continue;
      t = lookup(html);
      if (t != null) {
        el.innerHTML = t;
        el.setAttribute('data-i18n-done', '');
      }
    }

    // 2) アイコンと並んでいる文字など、テキスト部分だけが一致するもの
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var parent = node.parentElement;
      if (!parent || SKIP[parent.tagName] || parent.closest('[data-i18n-done]')) return;
      var raw = node.nodeValue;
      var tr = lookup(raw);
      if (tr == null) return;
      node.nodeValue = raw.match(/^\s*/)[0] + tr + raw.match(/\s*$/)[0];
    });

    // 3) 読み上げ用のラベルや画像の代替テキスト
    var ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
    document.querySelectorAll('[aria-label],[alt],[title],[placeholder]').forEach(function (el) {
      ATTRS.forEach(function (name) {
        if (!el.hasAttribute(name)) return;
        var tr = lookup(el.getAttribute(name));
        if (tr != null) el.setAttribute(name, tr);
      });
    });

    // 4) コマンド内の <名前> などの部分
    document.querySelectorAll('.cmd-code code').forEach(function (code) {
      code.textContent = code.textContent.replace(/<[^<>]+>/g, function (m) {
        return map[m] != null ? map[m] : m;
      });
    });
  }

  // 言語切り替えメニュー（選んだ言語は保存して、次回以降もその言語で表示）
  function initSwitcher() {
    var select = document.getElementById('lang-select');
    if (!select) return;
    select.value = lang;
    select.addEventListener('change', function () {
      var next = select.value;
      var saved = false;
      try { localStorage.setItem('lang', next); saved = true; } catch (e) { /* 保存できない環境では URL で指定 */ }
      var url = new URL(location.href);
      if (saved && !url.searchParams.has('lang')) {
        location.reload();
        return;
      }
      if (saved) url.searchParams.delete('lang');
      else url.searchParams.set('lang', next);
      location.replace(url.href);
    });
  }

  try {
    if (map) translatePage();
    initSwitcher();
  } finally {
    root.classList.remove('i18n-pending');
  }
})();
