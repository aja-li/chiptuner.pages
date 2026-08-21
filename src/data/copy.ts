export type Locale = "en" | "ja";

export const copy = {
  en: {
    localeName: "English",
    skip: "Skip to content",
    nav: {
      features: "Features",
      screens: "Screens",
      concept: "Concept",
      faq: "FAQ",
    },
    hero: {
      eyebrow: "A POCKET-SIZED CHIPTUNE MAKER",
      title: "Make tiny tracks. Catch big ideas.",
      body: "Build Game Boy Color-inspired loops in eight simple steps—wherever a melody finds you.",
      storeOverline: "COMING SOON ON THE",
      storeName: "App Store",
      storeNote: "For iPhone and iPad · Portrait",
      imageAlt: "ChipTuner melody editor showing a four-bar loop",
      chips: ["8 STEPS", "4 BARS", "ZERO CLUTTER"],
    },
    features: {
      eyebrow: "WHY CHIPTUNER",
      title: "Less setup. More sound.",
      items: [
        {
          number: "01",
          title: "Simple",
          text: "Tap the grid and hear your idea immediately. No production experience required.",
        },
        {
          number: "02",
          title: "Lightweight",
          text: "A focused eight-step workflow that stays quick enough for a spare minute.",
        },
        {
          number: "03",
          title: "Completely Free",
          text: "No ads, subscriptions, or in-app purchases. Every music tool is included.",
        },
        {
          number: "04",
          title: "Chiptune-inspired",
          text: "Pulse, wave, triangle, and noise voices give every loop a playful retro edge.",
        },
      ],
    },
    screens: {
      eyebrow: "INSIDE THE APP",
      title: "A tiny studio, screen by screen.",
      items: [
        {
          image: "/screens/main-menu.png",
          alt: "ChipTuner main menu",
          title: "Start without friction",
          text: "Songs, news, and a guided tutorial are always one tap away.",
        },
        {
          image: "/screens/track-list.png",
          alt: "ChipTuner track list for Greensleeves Demo",
          title: "Layer a full loop",
          text: "Combine drums, bass, and leads while keeping every track easy to reach.",
        },
        {
          image: "/screens/note-editor.png",
          alt: "ChipTuner eight-step melody editor",
          title: "Shape notes directly",
          text: "Tap to place notes, hold to stretch them, and build chords without leaving the grid.",
        },
        {
          image: "/screens/tutorial.png",
          alt: "ChipTuner tutorial explaining how to build drums",
          title: "Learn by making",
          text: "The built-in tutorial walks you through a complete four-bar song.",
        },
      ],
    },
    concept: {
      eyebrow: "MADE FOR THE IN-BETWEEN",
      title: "Your first step into music production can fit in your pocket.",
      body: "A commute, a coffee break, five quiet minutes before class—ChipTuner turns small gaps into playable loops. It keeps the joy of arranging music while leaving the intimidating parts of a full DAW for later.",
      moments: ["COMMUTE", "COFFEE BREAK", "LATE-NIGHT IDEA"],
      bridge: "Start with a loop. Move to a full DAW when you’re ready.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Good to know.",
      items: [
        {
          question: "Is ChipTuner free?",
          answer: "Yes. ChipTuner is completely free to use.",
        },
        {
          question: "Are there ads or in-app purchases?",
          answer: "No. There are no ads, subscriptions, or in-app purchases.",
        },
        {
          question: "Can I use it offline?",
          answer: "Yes. Song creation, editing, playback, saving, and loading work offline on your device.",
        },
        {
          question: "Can I export the music I make?",
          answer: "Yes. You can save or share your song as WAV, M4A, or MIDI.",
        },
      ],
    },
    footer: {
      description: "Small loops. Bright ideas.",
      privacy: "Privacy Policy",
      support: "Support",
      appStore: "App Store",
      status: "Coming soon",
      copyright: "© 2026 ChipTuner. All rights reserved.",
    },
  },
  ja: {
    localeName: "日本語",
    skip: "本文へ移動",
    nav: {
      features: "特徴",
      screens: "画面",
      concept: "コンセプト",
      faq: "FAQ",
    },
    hero: {
      eyebrow: "ポケットサイズのチップチューンメーカー",
      title: "ひらめきを、8ステップで。",
      body: "メロディを思いついた、その場所で。Game Boy Colorに着想を得たループ音楽を、シンプルな操作で組み立てられます。",
      storeOverline: "まもなく",
      storeName: "App Store に登場",
      storeNote: "iPhone・iPad対応 · 縦画面",
      imageAlt: "4小節のループを表示したChipTunerの音符編集画面",
      chips: ["8ステップ", "4小節", "迷わないUI"],
    },
    features: {
      eyebrow: "CHIPTUNERの特徴",
      title: "準備は少なく、音はもっと自由に。",
      items: [
        {
          number: "01",
          title: "Simple",
          text: "グリッドをタップすれば、すぐ音になります。音楽制作が初めてでも迷いません。",
        },
        {
          number: "02",
          title: "Lightweight",
          text: "8ステップに集中した軽快な操作。ほんの少しの空き時間でも曲作りを楽しめます。",
        },
        {
          number: "03",
          title: "Completely Free",
          text: "広告、サブスクリプション、アプリ内課金はありません。すべての機能を無料で使えます。",
        },
        {
          number: "04",
          title: "Chiptune-inspired",
          text: "パルス、ウェーブ、トライアングル、ノイズで、遊び心のあるレトロな音を作れます。",
        },
      ],
    },
    screens: {
      eyebrow: "アプリの中身",
      title: "小さなスタジオを、画面ごとに。",
      items: [
        {
          image: "/screens/main-menu.png",
          alt: "ChipTunerのメインメニュー",
          title: "迷わず始める",
          text: "曲一覧、お知らせ、チュートリアルへ、いつでもワンタップで移動できます。",
        },
        {
          image: "/screens/track-list.png",
          alt: "Greensleeves Demoを開いたChipTunerのトラック一覧",
          title: "音を重ねる",
          text: "ドラム、ベース、リードを組み合わせ、必要なトラックへすぐアクセスできます。",
        },
        {
          image: "/screens/note-editor.png",
          alt: "ChipTunerの8ステップ音符編集画面",
          title: "直接、音を置く",
          text: "タップで音符を置き、長押しで伸ばし、画面を離れずにコードも作れます。",
        },
        {
          image: "/screens/tutorial.png",
          alt: "ドラムの作り方を説明するChipTunerのチュートリアル",
          title: "作りながら覚える",
          text: "アプリ内チュートリアルで、4小節の曲を完成させるところまで案内します。",
        },
      ],
    },
    concept: {
      eyebrow: "すきま時間のために",
      title: "音楽制作への最初の一歩を、ポケットの中に。",
      body: "通勤中、コーヒーブレイク、授業前の5分。ChipTunerは短い空き時間を、演奏できるループに変えます。本格的なDAWの難しさは後に残して、まずは音を並べる楽しさから始められます。",
      moments: ["通勤中", "休憩時間", "夜のひらめき"],
      bridge: "まずはループから。準備ができたら、本格的なDAWへ。",
    },
    faq: {
      eyebrow: "FAQ",
      title: "よくある質問。",
      items: [
        {
          question: "無料ですか？",
          answer: "はい。ChipTunerはすべての機能を無料で利用できます。",
        },
        {
          question: "広告やアプリ内課金はありますか？",
          answer: "ありません。広告、サブスクリプション、アプリ内課金はありません。",
        },
        {
          question: "オフラインで使えますか？",
          answer: "はい。曲の作成、編集、再生、保存、読み込みは端末内でオフライン利用できます。",
        },
        {
          question: "作った曲を書き出せますか？",
          answer: "はい。WAV、M4A、MIDI形式で保存または共有できます。",
        },
      ],
    },
    footer: {
      description: "小さなループから、大きなひらめきを。",
      privacy: "プライバシーポリシー",
      support: "サポート",
      appStore: "App Store",
      status: "近日公開",
      copyright: "© 2026 ChipTuner. All rights reserved.",
    },
  },
} as const;

export function getCopy(locale: Locale) {
  return copy[locale];
}
