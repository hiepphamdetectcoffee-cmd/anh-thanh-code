import React from "react";
import { DesignSystem, Settings } from "../../types";
import { Stack } from "../../lib/stacks";
import UnifiedInputPane from "../unified-input/UnifiedInputPane";

interface Props {
  doCreate: (
    images: string[],
    inputMode: "image" | "video",
    textPrompt?: string,
    isAssetExtractionEnabled?: boolean
  ) => void;
  doCreateFromText: (text: string) => void;
  importFromCode: (code: string, stack: Stack) => void;
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
  designSystems: DesignSystem[];
  onAddNewDesignSystem: () => void;
  onManageDesignSystems: () => void;
}

const StartPane: React.FC<Props> = ({
  doCreate,
  doCreateFromText,
  importFromCode,
  settings,
  setSettings,
  designSystems,
  onAddNewDesignSystem,
  onManageDesignSystems,
}) => {
  return (
    <div className="flex flex-col justify-center items-center py-8 px-4">
      <div className="mb-8 text-center max-w-2xl">
        <div className="inline-flex items-center gap-2.5 mb-2">
          <img
            src="/favicon/main.png"
            alt="Logo Ảnh Thành Code"
            className="w-7 h-7 dark:invert"
          />
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Ảnh Thành Code
          </h1>
        </div>
        <p className="text-sm sm:text-base text-gray-500 dark:text-zinc-400">
          Chuyển ảnh chụp màn hình, thiết kế hoặc mô tả thành mã nguồn giao diện sạch bằng AI
        </p>
      </div>
      <UnifiedInputPane
        doCreate={doCreate}
        doCreateFromText={doCreateFromText}
        importFromCode={importFromCode}
        settings={settings}
        setSettings={setSettings}
        designSystems={designSystems}
        onAddNewDesignSystem={onAddNewDesignSystem}
        onManageDesignSystems={onManageDesignSystems}
      />
      <p className="mt-10 text-xs text-gray-400 dark:text-zinc-500 text-center">
        Mã nguồn mở theo giấy phép MIT · Việt hóa từ{" "}
        <a
          href="https://github.com/abi/screenshot-to-code"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-600 dark:hover:text-zinc-300"
        >
          abi/screenshot-to-code
        </a>
      </p>
    </div>
  );
};

export default StartPane;
