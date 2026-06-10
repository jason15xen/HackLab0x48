export type CaseStudyService = "ai-development" | "mobile" | "minecraft";

export type CaseStudy = {
  slug: string;
  category: string;
  categoryEN: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  features: string[];
  period: string;
  highlight: string;
  service: CaseStudyService;
  tech: string[];
  link?: string;
};

export const caseStudies: CaseStudy[] = [
  // —— AI開発 ——
  {
    slug: "ai-pose-recognition",
    category: "AI開発",
    categoryEN: "AI Development",
    title: "AI画像認識アプリ",
    summary:
      "Google ML Kitの骨格検出を活用し、カメラ映像からリアルタイムにヨガポーズの正確性をAI判定するモバイルアプリを開発。骨格座標33点から関節角度を算出する独自アルゴリズムを設計し、30fps以上の処理速度を維持。ML Kit・TFLite・MediaPipeの比較検証を経て技術選定し、プロジェクトリードとしてチームマネジメントとクライアント折衝も推進した受託開発案件。",
    challenge:
      "クライアントは、ユーザーが自宅でヨガを行う際にポーズの正確性をその場でフィードバックできるアプリを求めていた。カメラ映像に対するリアルタイム推論では、精度とフレームレートの両立が難しく、端末性能のばらつきにも対応する必要があった。加えて、iOS/Android双方で同等の体験を提供するため、オンデバイスMLの技術選定と実装方針を早期に固めることがプロジェクトの成否を左右していた。",
    solution:
      "FlutterをベースにiOS/Android両対応のアプリを構築。Google ML Kitの骨格検出で取得した33点の座標から関節角度を計算し、ポーズごとの正確性スコアをリアルタイム表示するロジックを設計した。ML Kit・TensorFlow Lite・MediaPipeを実機検証で比較し、精度・速度・保守性のバランスから最適な構成を採用。ネイティブ連携が必要な部分はKotlin/Swiftで補完し、Firebaseを活用してアプリ基盤を整備した。",
    outcome:
      "30fps以上のリアルタイム判定を維持するモバイルアプリをリリース。技術選定の根拠をクライアントに提示しながら開発を進め、プロジェクトリードとして要件調整・進行管理・品質レビューを一貫して担当。フィットネス×AIの実用レベルでのオンデバイス推論の実績として、同種案件への応用が可能な基盤を構築した。",
    features: [
      "骨格座標33点からの関節角度計算・ポーズ判定",
      "ML Kit / TFLite / MediaPipe の比較検証と技術選定",
      "30fps以上のリアルタイムカメラ推論",
      "FlutterによるiOS/Androidクロスプラットフォーム対応",
      "プロジェクトリード（チームマネジメント・クライアント折衝）",
    ],
    period: "受託開発",
    highlight: "30fps+ リアルタイム判定",
    service: "ai-development",
    tech: ["Flutter", "Dart", "Kotlin", "Swift", "ML Kit", "Firebase"],
  },
  {
    slug: "ai-3d-scan-system",
    category: "AI開発",
    categoryEN: "AI Development",
    title: "3D空間スキャンシステム",
    summary:
      "3DGS（3D Gaussian Splatting）を活用した空間スキャン・3Dデータ自動生成システムを開発。iOSアプリでLiDARセンサーを使った空間撮影機能を実装し、撮影データから自動で3DGSファイルを生成するWebサービスを構築。Pythonによる3DGS作成・レンダリングパイプラインと、メタ情報抽出・解析ツールも合わせて開発した受託案件。",
    challenge:
      "室内空間を高精度に3D化し、後工程で再利用できるデータ形式として提供する必要があった。従来の3Dスキャンでは撮影からデータ化までの工程が煩雑で、非エンジニアでも扱える自動化パイプラインが求められていた。LiDARによる撮影、サーバー側での3DGS生成、プレビュー・解析までを一気通貫で設計する必要があった。",
    solution:
      "SwiftでLiDARセンサーを使った空間撮影機能を備えたiOSアプリを開発。撮影データはクラウド（GCP）上の処理パイプラインに送られ、Python・PyTorch・Open3D・COLMAPを組み合わせて3DGSファイルを自動生成する。Blender連携やレンダリング処理、メタ情報の抽出・解析ツールも実装し、Webサービスから一連のフローを操作できるようにした。",
    outcome:
      "撮影から3DGSファイル生成までの自動化フローを確立し、受託先へ納品。空間データの生成コストと手作業を大幅に削減する仕組みを実現。3D Gaussian Splattingを用いた空間デジタル化の実践知見を蓄積し、類似の3D・CV案件に展開可能なパイプラインを構築した。",
    features: [
      "iOS LiDARセンサーによる空間撮影アプリ",
      "3DGS（3D Gaussian Splatting）自動生成パイプライン",
      "Python / PyTorch による作成・レンダリング処理",
      "メタ情報抽出・解析ツール",
      "GCP上のWebサービス連携",
    ],
    period: "受託開発",
    highlight: "3DGS 自動生成",
    service: "ai-development",
    tech: ["Swift", "Python", "PyTorch", "Open3D", "COLMAP", "Blender", "GCP"],
  },
  {
    slug: "ai-coding-education",
    category: "AI開発",
    categoryEN: "AI Development",
    title: "AI×コーディング教育",
    summary:
      "キッズプログラミングスクール8x9向けEdTechプラットフォームの一部として、AI×プログラミング教育モジュールを設計・開発。GraalVM上でJavaScript/Pythonランタイムを統合し、PC基礎からAI×コーディング実践までを含む全5章カリキュラムのうち、AI学習に関わる章の教材・実行環境を構築。子どもが段階的にAIとコードを体験できる学習導線を実現した。",
    challenge:
      "プログラミング初学者である子どもに対し、AIを「触れる道具」として教えるには、難易度の段階設計と安全なコード実行環境の両方が必要だった。単なるAI体験ではなく、実際にコードを書いてAIの挙動を理解するカリキュラムとして、マルチ言語ランタイムと教材コンテンツを一体で提供する必要があった。",
    solution:
      "GraalVM上でJavaScript/Pythonランタイムを統合し、学習者がブラウザ上でコードを実行できる環境を構築。AI×コーディング実践章では、視覚的に結果がわかる課題設計と、段階的に複雑さを上げる5章構成のカリキュラムを設計。教材テキスト・課題データ・実行環境をセットで開発し、講師が授業で使いやすい管理フローにも配慮した。",
    outcome:
      "PC基礎からAI×コーディング実践までの学習パスを完成。スクール8x9のカリキュラム基盤として継続運用され、子ども向けAI教育の実地経験を蓄積。マルチ言語ランタイムと教育コンテンツを組み合わせたEdTech開発のノウハウとして、同スクールのプラットフォーム全体の競争力を強化した。",
    features: [
      "GraalVMによるJavaScript/Pythonマルチ言語実行環境",
      "AI×コーディング実践を含む全5章カリキュラム設計",
      "段階的難易度の教材・課題コンテンツ",
      "子ども向けに最適化した学習UI・実行フロー",
      "スクール8x9授業運用への組み込み",
    ],
    period: "継続運用",
    highlight: "全5章カリキュラム",
    service: "ai-development",
    tech: ["GraalVM", "JavaScript", "Python", "Kotlin", "TypeScript", "React"],
  },
  // —— モバイル ——
  {
    slug: "payment-service-app",
    category: "モバイル",
    categoryEN: "Mobile",
    title: "決済サービスアプリ",
    summary:
      "決済サービスのiOS/Android対応モバイルアプリを開発。カード入力・QRコード決済・残高表示などの決済フローUIを設計し、トークナイゼーション・暗号化通信・冪等性制御を含む決済ゲートウェイAPI連携を実装。SSL Certificate Pinning、生体認証連携、画面キャプチャ防止などセキュリティ要件を徹底し、PCI DSS準拠を意識した設計で約10ヶ月にわたり開発した金融系受託案件。",
    challenge:
      "決済アプリでは、ユーザー体験の良さとセキュリティの厳格さを同時に満たす必要がある。カード情報の取り扱い、通信の暗号化、二重決済の防止、なりすまし対策など、金融サービスに求められる要件が多数あり、Flutterで両OSに展開しながらネイティブ級のセキュリティを担保することが課題だった。",
    solution:
      "Flutterで決済フロー全体のUI/UXを設計・実装。決済ゲートウェイAPIとはトークナイゼーション方式で連携し、カード番号をアプリ内に保持しない構成とした。SSL Certificate Pinningで中間者攻撃を防止し、生体認証・画面キャプチャ防止を実装。API呼び出しには冪等性制御を入れ、QRコード決済・残高表示・取引履歴など主要機能を段階的にリリースした。",
    outcome:
      "約10ヶ月の開発期間を経て、本番運用に耐える決済アプリをリリース。PCI DSS準拠を意識したセキュリティ設計をクライアントと合意しながら実装し、金融系モバイルアプリの受託開発実績として信頼性の高い事例を確立。Flutter×セキュア決済の組み合わせにおける実装パターンを社内に蓄積した。",
    features: [
      "カード入力・QRコード決済・残高表示フロー",
      "トークナイゼーション・暗号化通信・冪等性制御",
      "SSL Certificate Pinning・生体認証・画面キャプチャ防止",
      "決済ゲートウェイAPI連携",
      "PCI DSS準拠を意識したセキュリティ設計",
    ],
    period: "約10ヶ月",
    highlight: "PCI DSS準拠設計",
    service: "mobile",
    tech: ["Flutter", "Dart", "iOS", "Android", "Firebase"],
  },
  {
    slug: "video-streaming-app",
    category: "モバイル",
    categoryEN: "Mobile",
    title: "動画配信アプリ",
    summary:
      "動画配信サービスのiOS/Android対応モバイルアプリを開発。HLS/DASH対応のストリーミング再生、適応ビットレート制御、DRM（Widevine/FairPlay）対応を実装。シーク・再生速度変更・ピクチャ・イン・ピクチャ・字幕切替・画質選択・連続再生などのプレイヤー機能を充実させ、オフラインダウンロードとプリフェッチによる再生開始時間の短縮も実現した。",
    challenge:
      "動画配信サービスでは、多様なネットワーク環境でも快適に視聴できるプレイヤーが求められる。ストリーミングプロトコル対応、DRMによるコンテンツ保護、オフライン視聴、再生品質の切り替えなど、メディアアプリに特有の高度な要件をFlutterベースで両OSに統一的に実装する必要があった。",
    solution:
      "Flutterを基盤に、HLS/DASH対応のストリーミング再生エンジンを構築。適応ビットレート制御で回線状況に応じた画質切り替えを実装し、Widevine/FairPlayによるDRM対応をPlatform Channel経由でネイティブと連携。シーク・倍速再生・PiP・字幕・画質選択・連続再生に加え、オフラインダウンロードとプリフェッチで初回再生の待ち時間を短縮した。",
    outcome:
      "本番運用に耐える動画配信アプリをリリース。ユーザー体験を損なわずコンテンツ保護を実現し、オフライン視聴ニーズにも対応。メディア系モバイルアプリにおけるFlutter + ネイティブ連携の実装ノウハウを確立した。",
    features: [
      "HLS/DASHストリーミング・適応ビットレート制御",
      "DRM対応（Widevine / FairPlay）",
      "シーク・倍速・PiP・字幕・画質選択・連続再生",
      "オフラインダウンロード・プリフェッチ",
      "Platform Channelによるネイティブプレイヤー連携",
    ],
    period: "受託開発",
    highlight: "HLS/DASH · DRM対応",
    service: "mobile",
    tech: ["Flutter", "Dart", "Kotlin", "Swift", "Platform Channel"],
  },
  {
    slug: "iot-smart-home-app",
    category: "モバイル",
    categoryEN: "Mobile",
    title: "IoTスマートホームアプリ",
    summary:
      "カーテンや照明をBLEデバイス経由で操作するスマートホーム制御アプリを開発。サーバーから取得したJSON定義をもとにUIを動的に自動生成する仕組みを設計・実装し、デバイス構成の変更にアプリ更新なしで対応できる柔軟なアーキテクチャを実現。BLE接続管理（スキャン・ペアリング・再接続制御）もFlutterで実装した。",
    challenge:
      "スマートホーム製品では、モデルや構成が頻繁に変わるため、デバイス追加のたびにアプリをストア更新する運用は現実的ではない。カーテン・照明など複数種のBLEデバイスを安定制御しつつ、サーバー側の定義変更だけでUIと操作項目を反映できる仕組みが求められていた。",
    solution:
      "サーバーから取得するJSONスキーマに基づき、操作画面を動的生成するアーキテクチャを設計。デバイス種別ごとのコマンド定義・表示ラベル・操作UIをJSONで記述し、アプリは汎用レンダラとして機能する構成とした。BLE層ではスキャン・ペアリング・切断後の自動再接続を実装し、iOS/Android双方で安定した接続体験を提供した。",
    outcome:
      "デバイス構成の変更にアプリ更新なしで対応できる柔軟なスマートホームアプリをリリース。IoT×モバイルの受託開発において、保守コストを抑えつつ製品ラインナップの拡張に耐える設計を実現。BLE制御と動的UI生成の実装パターンを確立した。",
    features: [
      "JSON定義によるUI動的自動生成",
      "カーテン・照明などBLEデバイス制御",
      "BLEスキャン・ペアリング・再接続制御",
      "アプリ更新なしでのデバイス構成変更対応",
      "FlutterによるiOS/Android両対応",
    ],
    period: "受託開発",
    highlight: "JSON動的UI生成",
    service: "mobile",
    tech: ["Flutter", "Dart", "BLE", "iOS", "Android"],
  },
  {
    slug: "healthcare-ble-app",
    category: "モバイル",
    categoryEN: "Mobile",
    title: "ヘルスケアBLEアプリ",
    summary:
      "呼気検査デバイスとBLE連携するiOS/Android対応モバイルアプリを開発。BLE通信プロトコル設計からデバイススキャン・ペアリング・自動再接続制御まで一貫して実装。検査データのリアルタイム波形グラフ表示、検査結果の解析・判定ロジック、PDF/CSVレポート出力機能を搭載し、精度と信頼性が求められるヘルスケア領域での開発を担当した。",
    challenge:
      "医療・ヘルスケア領域では、測定データの正確性と再現性が厳しく問われる。呼気検査デバイスとのBLE通信はプロトコル設計から見直す必要があり、通信断・再接続時のデータ欠損、検査結果の誤判定を防ぐロジックが不可欠だった。現場で使えるレポート出力まで含めた一貫したUXが求められていた。",
    solution:
      "デバイス仕様に合わせたBLE通信プロトコルを設計し、スキャン・ペアリング・自動再接続を実装。受信データはリアルタイムで波形グラフに反映し、検査アルゴリズムで結果を解析・判定。PDF/CSV形式でのレポート出力機能を搭載し、FlutterでiOS/Android双方に同一の検査フローを提供した。",
    outcome:
      "ヘルスケア領域で求められる精度と信頼性を満たすアプリを納品。検査の一連の流れをモバイルアプリ上で完結させ、BLE×医療デバイス連携の実績を確立。プロトコル設計からUIまで一貫して担当した事例として、同種のヘルスケアIoT案件に応用可能な基盤を構築した。",
    features: [
      "BLE通信プロトコル設計・実装",
      "デバイススキャン・ペアリング・自動再接続",
      "リアルタイム波形グラフ表示",
      "検査結果の解析・判定ロジック",
      "PDF/CSVレポート出力",
    ],
    period: "受託開発",
    highlight: "BLEプロトコル設計",
    service: "mobile",
    tech: ["Flutter", "Dart", "BLE", "iOS", "Android"],
  },
  {
    slug: "kids-watch-app",
    category: "モバイル",
    categoryEN: "Mobile",
    title: "子供見守りアプリ",
    summary:
      "子供見守りデバイス向けAndroidアプリの保守・機能開発を担当。GPSによる位置情報共有、音声メモ送受信ができる見守りサービスの公式アプリとして、NDK/JNIによるOggVorbis音声のNative実装、Stripe SDK連携、交通系ICカード連携（NFC/FeliCaリーダー・IC残高読取・乗車履歴取得）など多岐にわたる機能を開発。レガシーコードのJetpackアーキテクチャへの段階的マイグレーションも推進した。",
    challenge:
      "長年運用されている見守りアプリは、機能追加のたびにレガシー構成が足かせとなっていた。GPS位置共有・音声メモに加え、決済や交通系IC連携など周辺機能の拡張が求められ、既存コードを壊さずに近代化しながら新機能を載せる必要があった。",
    solution:
      "Androidネイティブ（Kotlin/Java）で機能開発を継続。音声メモはNDK/JNIでOggVorbisをNative実装し、パフォーマンスと互換性を確保。Stripe SDKで決済連携、NFC/FeliCaでIC残高読取・乗車履歴取得を実装。並行してJetpackアーキテクチャへ段階的にリファクタリングし、保守性とテスト容易性を改善した。",
    outcome:
      "見守りサービスの公式アプリとして機能を拡充し、継続的なリリースを実現。レガシーコードの近代化を進めながら新機能を追加する保守開発の実績を確立。GPS・音声・決済・NFCを横断するネイティブAndroid開発のノウハウを蓄積した。",
    features: [
      "GPS位置情報共有・音声メモ送受信",
      "NDK/JNIによるOggVorbis Native音声処理",
      "Stripe SDK決済連携",
      "NFC/FeliCa（IC残高読取・乗車履歴取得）",
      "Jetpackアーキテクチャへの段階的マイグレーション",
    ],
    period: "保守・機能開発",
    highlight: "NDK · NFC/FeliCa",
    service: "mobile",
    tech: ["Kotlin", "Java", "NDK", "BLE", "Stripe SDK", "NFC"],
  },
  // —— マインクラフト ——
  {
    slug: "ai-education-platform",
    category: "マインクラフト",
    categoryEN: "Minecraft",
    title: "AI教育プラットフォーム",
    summary:
      "キッズプログラミングスクール8x9向けに、Minecraft Java EditionをベースとしたAI・プログラミング教育EdTechプラットフォームを設計・開発。GraalVM上でJavaScript/Pythonランタイムを統合し、マルチ言語対応の学習環境を構築。全5章のカリキュラム（PC基礎からAI×コーディング実践まで）を完成させ、10年以上にわたり継続運用中。Kotlin Coroutinesによる高並行処理で数十名の同時接続を安定処理し、OSSプラグインをModrinthで公開している。",
    challenge:
      "子ども向けプログラミングスクールでは、マインクラフトを教材にしながらPC操作・コーディング・AIまで一貫して教える必要があった。既存の汎用ツールではカリキュラムの段階設計や同時接続数の安定性が不足し、スクール運営に必要な学習管理・授業連携も含めた専用プラットフォームが不可欠だった。",
    solution:
      "Minecraft Java Editionをコアに、GraalVMでJavaScript/Pythonランタイムを統合したEdTechプラットフォームを一から設計。Kotlin Coroutinesで高並行処理を実現し、数十名が同時に接続しても安定するサーバー構成を構築。React/TypeScriptの管理画面、LiveKit連携、Dockerによるデプロイ環境も整備。全5章のカリキュラムと教材を開発し、OSSプラグインはModrinthで公開した。",
    outcome:
      "10年以上にわたり継続運用されるスクール基盤として定着。数十名同時接続の安定運用を実現し、教育コミュニティへのOSS貢献も継続。衛星教室プログラムとして全国展開を設計中で、EdTech×Minecraft領域における独自のプロダクト資産を確立した。",
    features: [
      "Minecraft Java Editionベースの学習環境",
      "GraalVMマルチ言語ランタイム（JavaScript/Python）",
      "全5章カリキュラム（PC基礎〜AI×コーディング）",
      "Kotlin Coroutinesによる数十名同時接続",
      "ModrinthでのOSSプラグイン公開",
      "LiveKit・Docker・React管理画面",
    ],
    period: "10年+ 継続運用",
    highlight: "数十名 同時接続",
    link: "https://www.8x9.jp",
    service: "minecraft",
    tech: ["Kotlin", "Java", "GraalVM", "TypeScript", "React", "LiveKit", "Docker"],
  },
  {
    slug: "minecraft-oss-plugins",
    category: "マインクラフト",
    categoryEN: "Minecraft",
    title: "教育用OSSプラグイン",
    summary:
      "スクール8x9および教育現場向けに開発したMinecraftプラグインをOSSとして整備し、Modrinthで公開。授業で使いやすい機能設計、インストール手順・利用ドキュメントの整備を行い、スクール外の教育機関やコミュニティでも活用できる形で提供。教育×オープンソースの両立を通じて、プログラミング学習の普及に貢献している。",
    challenge:
      "スクール内で培ったプラグインは授業には最適だが、外部の教育現場では導入方法や設定がわかりにくく、再利用が進まないことがあった。オープンソースとして公開するには、コードの整理、ライセンス整備、ドキュメント化、Modrinthでの配布体制が必要だった。",
    solution:
      "授業で実績のあるプラグインをリファクタリングし、OSSとして公開可能な形に整備。Spigot/Bukkit APIを用いた機能を教育向けに最適化し、Modrinthで配布。README・セットアップガイド・利用シナリオを文書化し、教育者が自力で導入できるようにした。",
    outcome:
      "Modrinthでの公開を通じて教育コミュニティへ貢献。スクール外の学習環境でもプラグインが利用されるようになり、HackLabのマインクラフト教育領域における認知と信頼を拡大。OSS運用のノウハウを社内に蓄積した。",
    features: [
      "Spigot/Bukkitベースの教育向けプラグイン",
      "Modrinthでの公開・配布",
      "インストール・設定ドキュメント整備",
      "授業シナリオに最適化した機能設計",
      "OSSライセンス・コミュニティ公開",
    ],
    period: "継続公開",
    highlight: "Modrinth 公開",
    service: "minecraft",
    tech: ["Java", "Spigot", "Bukkit", "Minecraft"],
  },
  {
    slug: "minecraft-school-curriculum",
    category: "マインクラフト",
    categoryEN: "Minecraft",
    title: "スクール教材・カリキュラム",
    summary:
      "2016年開校のキッズプログラミングスクール8x9向けに、マインクラフトを活用した独自カリキュラムを設計・開発。マイクラで遊ぶ入門からコマンドブロック、JavaによるMod作成入門、オリジナルゲーム制作まで4段階の学習ステップを構築。カスタムワールドと教材コンテンツを開発し、楽しみながらプログラミングの基礎から応用まで学べる定番教材として継続利用されている。",
    challenge:
      "子ども向けプログラミング教育では、最初の「楽しさ」が継続学習の鍵になる。マインクラフトを使いながら、いきなり難しいコードではなく、コマンドブロックから段階的にJavaへ進む導線が必要だった。年齢・スキルに応じたワールド設計と教材の更新サイクルも求められていた。",
    solution:
      "4段階カリキュラムを設計——レベル1「マイクラで遊ぼう」、レベル2「コマンドブロック」、レベル3「Mod作成入門」、レベル4「オリジナルゲーム制作」。各レベルに専用ワールド・課題・教師用ガイドを開発。Redstoneやコマンドブロックでプログラミング的思考を育て、最終的にJavaでMod開発へ接続する学習パスを構築した。",
    outcome:
      "2016年開校から継続利用される定番教材基盤として定着。子どもが楽しみながら論理的思考とコーディングスキルを習得できるカリキュラムを確立。スクール8x9のブランド価値を支えるコンテンツ資産となり、マインクラフト教育の実績として対外アピールが可能になった。",
    features: [
      "4段階カリキュラム（遊び→コマンド→Mod→ゲーム制作）",
      "カスタムワールド・教材コンテンツ開発",
      "コマンドブロックによるプログラミング思考の導入",
      "Java Mod作成への段階的ステップアップ",
      "教師向け授業ガイド・運用ノウハウ",
    ],
    period: "2016年〜",
    highlight: "4段階カリキュラム",
    link: "https://www.8x9.jp",
    service: "minecraft",
    tech: ["Minecraft", "Java", "Command Blocks", "Mod"],
  },
];
