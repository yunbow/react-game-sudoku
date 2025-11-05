# 数独ゲーム (TypeScript + React + Storybook)

React 18とTypeScriptで構築された数独ゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-sudoku/demo/

## 主要機能

### 操作方法
- **数字キー (1-9)**: 数字を入力
- **Backspace/Delete**: セルを消去
- **矢印キー**: セル移動
- **マウスクリック**: セル選択
- **新しいゲームボタン**: 新しいゲームを開始
- **チェックボタン**: 現在の入力をチェック
- **解答ボタン**: 解答を表示
- **メモボタン**: メモモードの切り替え

### ゲーム機能
- 3つの難易度レベル（初級・中級・上級）
- セル選択とハイライト機能
- メモ機能（小さな数字でメモ書き）
- ヒント・消去・チェック機能
- タイマー機能
- ミスカウント（3回でゲームオーバー）
- キーボード操作対応

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── sudoku/                 # 数独ゲーム機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── Cell/           # 数独セル
│       │   ├── SudokuBoard/    # 9x9ボード
│       │   ├── SudokuGame/     # ゲーム全体
│       │   ├── GameControls/   # ゲーム操作
│       │   ├── GameStats/      # 統計情報
│       │   ├── NumberPad/      # 数字入力パッド
│       │   ├── Modal/          # モーダルダイアログ
│       │   └── Select/         # 難易度選択
│       ├── useSudokuGame.ts    # ゲーム状態管理フック
│       ├── sudokuLogic.ts      # ゲームロジック
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント
│   ├── Button/                 # 操作ボタン
│   └── Text/                   # テキスト表示
├── stories/                    # Storybook用ストーリー
├── Config.ts                   # 設定値
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License