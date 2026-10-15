# Connecting to ONGEKI (オンゲキ)

?> For connection, serial port, lighting, or calibration issues, see the [FAQ](/en-us/simgeki2/configs/game-ongeki/faq).

Your device needs to be configured before it can connect to ONGEKI (オンゲキ). Follow the steps below to set it up.

1. Check your device's operating mode, or choose your preferred mode.
2. Visit [SimGEKI-WebControl](https://simdevices.bysb.net/SimGEKI-WebControl/).
3. Connect to your device on the Device Configuration (`设备配置`) page.
4. Find Read Current Input Mode (`读取当前输入模式`) under Input Mode (`输入模式`).
5. Depending on whether the input mode is DLL mode (`DLL模式`, SimGEKI_IO) or IO4-compatible mode (`IO4兼容`, IO4 emulation), find the corresponding configuration instructions later in this page.
6. You can also select an input mode manually and click Save Configuration (`保存配置`) to use that mode.

---

## Using SimGEKI_IO

mu3io-simgeki is an input DLL adapted to a dedicated API. It provides interfaces that allow other applications to connect to SimGEKI products and read and configure input and output information. Its header definitions meet the relevant `segatools` requirements.

- [mu3io-simgeki source code](https://github.com/SimDevices-Project/mu3io-simgeki)

### Editing the Configuration File

First, make sure you have downloaded `simgeki_io.dll` and its configuration file, `simgeki_io.ini`, and placed them correctly in the game directory. Then follow these steps to edit your configuration file.

1. Find and open your configuration file. In most environments, it is named `segatools.ini`; if you have changed the relevant settings, open the corresponding file.
2. In the `[io4]` section, find `enable` and change its value to `1`.
3. In the `[mu3io]` section, find `path` and change its value to `simgeki_io.dll`.
4. In the `[led15093]` section, find `enable` and change its value to `1`.
5. Save your configuration file.

After completing these steps, you can start the game and calibrate the joystick.

### Calibrating the Joystick

After starting the game, you may need to calibrate the joystick to use SimGEKI properly. Follow these steps to calibrate it in the game.

1. Start the game and press the `Test` button on your device to open the test menu. The button is on the rear right of the device, toward the left.
2. Follow the button instructions at the bottom of the screen and select Joystick Settings (`レバー設定`).
3. Center the joystick, then select Restore Initial Settings (`初期設定に戻す`) to initialize the joystick settings.
4. Move the joystick all the way to the left, then all the way to the right.
5. Select Finish (`終了`) to complete joystick configuration.
6. Select Save (`保存する`) to save the joystick calibration.
7. Select Exit (`終了`) in the test menu to leave it.

You should now be able to play the game with SimGEKI. Enjoy the game.

---

## Using IO4 Emulation

SimGEKI has built-in IO4 emulation, which lets it communicate directly with the game using a method similar to IO4 communication.

### Editing the Configuration File

We recommend editing the configuration file manually. If you find it difficult to read or edit, try referring to the example configuration file.

#### Editing the Configuration File Manually

1. Find and open your configuration file. In most environments, it is named `segatools.ini`; if you have changed the relevant settings, open the corresponding file.
2. In the `[aime]` section, find `enable` and change its value to `0`.
3. Delete all contents under the `[aimeio]` section. If the section does not exist, skip this step.
4. In the `[io4]` section, find `enable` and change its value to `0`.
5. Delete all contents under the `[mu3io]` section. If the section does not exist, skip this step.
6. In the `[led15093]` section, find `enable` and change its value to `0`.
7. Save your configuration file.

#### Using the Example Configuration File

Alternatively, find your configuration file and edit it according to the following example.

```ini
[vfs]
amfs=amfs
option=option
appdata=appdata

[aime]
enable=0

[dns]
default=aqua.naominet.live

[netenv]
enable=1

[keychip]
gameId=SDDT

[gpio]
enable=1
freeplay=0
dipsw1=1

[gfx]
enable=1

[led15093]
enable=0

[io4]
enable=0
```

The configuration above connects your game to the [RinNET](https://portal.naominet.live/) server and sets the basic options for your controller. You can use it as a reference when editing your settings.

!> The [RinNET](https://portal.naominet.live/) server may require a correctly configured KeyChip ID to work properly. Refer to the instructions in the [RinNET server](https://portal.naominet.live/) dashboard to configure your file.

### Calibrating the Joystick

After starting the game, you may need to calibrate the joystick to use SimGEKI properly. Follow these steps to calibrate it in the game.

1. Start the game and press the `Test` button on your device to open the test menu. The button is on the rear right of the device, toward the left.
2. Follow the button instructions at the bottom of the screen and select Joystick Settings (`レバー設定`).
3. Center the joystick, then select Restore Initial Settings (`初期設定に戻す`) to initialize the joystick settings.
4. Move the joystick all the way to the left, then all the way to the right.
5. Select Finish (`終了`) to complete joystick configuration.
6. Select Save (`保存する`) to save the joystick calibration.
7. Select Exit (`終了`) in the test menu to leave it.

You should now be able to play the game with SimGEKI. Enjoy the game.
