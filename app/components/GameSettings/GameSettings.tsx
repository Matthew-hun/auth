import { GameActionType, useGame } from "@/app/GameHandler/GameProvider";
import { CheckoutType, GameMode, ISettings } from "@/app/GameHandler/Settings";
import React, { FC, useEffect } from "react";
import {
  Button,
  Checkbox,
  CheckboxProps,
  ColorPicker,
  ConfigProvider,
  Input,
  InputNumber,
  message,
  Segmented,
  Select,
} from "antd";
import {
  IoAddCircle,
  IoClose,
  IoPeople,
  IoPersonAdd,
  IoPlay,
  IoSettings,
} from "react-icons/io5";

interface ISettingsProps {
  settings: ISettings;
  setSettings: React.Dispatch<React.SetStateAction<ISettings>>;
}

const GameSettings: FC<ISettingsProps> = ({
  settings,
  setSettings,
}: ISettingsProps) => {
  const { game, dispatch } = useGame();

  useEffect(() => {
    setSettings(game.settings);
  }, [game.settings]);

  const handleSettingsChange = <T extends keyof ISettings>(
    key: T,
    value: ISettings[T]
  ) => {
    // Új settings objektum létrehozása
    const newSettings = { ...settings, [key]: value };

    // State frissítése
    setSettings(newSettings);

    // Dispatch az új értékkel
    dispatch({ type: GameActionType.SET_SETTINGS, payload: newSettings });
  };

  return (
    <ConfigProvider
    // theme={{
    //   components: {
    //     Segmented: {
    //       itemActiveBg: "var(--color-primary-active)",
    //       itemHoverBg: "var(--color-primary-hover)",
    //       itemSelectedBg: "var(--color-primary)",
    //       trackBg: "var(--color-background)",
    //       itemColor: "white",
    //       itemHoverColor: "white",
    //       itemSelectedColor: "white",
    //     },
    //     InputNumber: {
    //       colorBgContainer: "var(--color-background)",
    //       colorText: "white",
    //       colorBorder: "transparent",
    //       colorPrimary: "var(--color-primary)",
    //       colorPrimaryHover: "var(--color-primary-hover)",
    //     },
    //   },
    //   token: {
    //     colorText: "white",
    //     colorPrimary: "var(--color-primary)",
    //     colorPrimaryBorder: "var(--color-primary)",
    //     colorPrimaryHover: "var(--color-primary-hover)",
    //     colorBgContainer: "var(--color-background)",
    //     colorBorder: "transparent",
    //   },
    // }}
    >
      <div className="text-black">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center">
            <IoSettings className="text-sm" />
          </div>
          <h2 className="text-xl font-semibold">Match Settings</h2>
        </div>

        <div className="flex flex-wrap gap-6">
          {/* Game Mode */}
          <div className="space-y-3">
            <label className="block text-sm font-medium">Game Mode</label>
            <Segmented
              options={Object.values(GameMode)}
              value={settings?.gameMode ?? GameMode.FirstTo}
              onChange={(value) => handleSettingsChange("gameMode", value)}
              size="large"
            />
          </div>

          {/* Legs */}
          <div className="space-y-3">
            <label className="block text-sm font-medium">Number of Legs</label>
            <Segmented
              options={Array.from({ length: 5 }, (_, i) => i + 1)}
              value={settings?.numberOfLegs ?? 3}
              onChange={(value) => handleSettingsChange("numberOfLegs", value)}
              size="large"
            />
          </div>

          {/* Checkout Mode */}
          <div className="space-y-3">
            <label className="block text-sm font-medium">Checkout Mode</label>
            <Segmented
              options={Object.values(CheckoutType)}
              value={settings?.checkoutMode ?? CheckoutType.Double}
              onChange={(value) => handleSettingsChange("checkoutMode", value)}
              size="large"
            />
          </div>

          {/* Starting Score */}
          <div className="space-y-3">
            <label className="block text-sm font-medium">Starting Score</label>
            <InputNumber
              value={settings?.startingScore ?? 501}
              onChange={(value) =>
                handleSettingsChange("startingScore", Number(value))
              }
              controls={false}
              size="large"
            />
          </div>
        </div>

        {/* Random Options */}
        <div className="mt-8 pt-6">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={settings?.popupScoreDisplay ?? false}
                onChange={(e) =>
                  handleSettingsChange("popupScoreDisplay", e.target.checked)
                }
                className=""
              />
              <span className="font-medium">Display score</span>
            </div>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default GameSettings;
