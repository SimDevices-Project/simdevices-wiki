# Introduction to SimGETRO

SimGETRO is an arcade-style game controller that communicates with your gaming device over USB. It has multiple buttons and RGB lighting groups, a single-axis joystick, and a built-in NFC reader, supporting a range of game control input and output modes.

## Hardware Information

### Functions

![Overview diagram](../../../../simgetro/manual/intro-simgetro/imgs/simgetro-defines.png)

Refer to the image above for the following function descriptions.

| No. | Name | Function |
| ---- | ---------- | ---------- |
| ① | LSide | Left side key |
| ② | RSide | Right side key |
| ③ | L1 | Left button 1 |
| ④ | L2 | Left button 2 |
| ⑤ | L3 | Left button 3 |
| ⑥ | R1 | Right button 1 |
| ⑦ | R2 | Right button 2 |
| ⑧ | R3 | Right button 3 |
| ⑨ | LMenu | Left menu button |
| ⑩ | RMenu | Right menu button |
| ⑪ | Test | Test button |
| ⑫ | Service | Service button |
| ⑬ | Coin | Coin button |
| ⑭ | Lever | Joystick |
| ⑮ | CardReader | Reader |
| ⑯ | Aux-Out | Audio output port |
| ⑰ | Aux-In | Audio input port |
| ⑱ | USB | USB-B port |


### Structural Design

SimGETRO uses an aluminum extrusion frame with aluminum alloy panels on the outside. The top is covered by a UV-printed decorative acrylic panel. The artwork on this panel was redrawn and has source files; it is not a publicly available image resource. The side keys use 3mm steel plates as their bases. According to mechanical simulations, they can theoretically withstand an impact force of 30kgf without plastic deformation.

### Button Configuration

SimGETRO is equipped with the following buttons:

- Main buttons: Baolian 60mm square buttons.
- MENU buttons: Sanwa 24mm square buttons.
- Coin, Test, and Service buttons: Baolian 24mm round buttons.

For the main buttons, SimGETRO uses custom 6Pin integrated RGB microswitches. Their carefully designed clips make removal, installation, and replacement easy. Various actuation force options are also available to suit your needs.

### Side Keys and Joystick

The side keys and joystick use mechanisms designed by SimDevices. The side keys contain custom leaf springs to provide stable, consistent return force, along with high-performance photoelectric switches for accurate and reliable response. The joystick uses an in-house design with custom metal moving parts, allowing its damping to be adjusted easily with a single wrench. Through repeated iterations and measurements, SimGETRO closely reproduces the appearance, dimensions, and feel of the arcade experience. The side key stickers also use redrawn artwork with source files, rather than publicly available image resources.

### Peripherals

SimGETRO combines reliable core hardware with thoughtfully designed peripherals. In addition to the basic game controller, it provides a separate reader developed around the PN532, as well as a rear audio port to meet practical needs. Safety and reliability are also ongoing goals. The SimGETRO main controller, reader, side key lighting boards, and even the front and rear I/O panels all use separate circuit boards, with ESD protection where needed to ensure stable, reliable operation. If a failure does occur, repair and replacement are straightforward.

## Dimensions

Use the dimensions listed here to understand how much space the device requires and plan ahead. Please note that these dimensions are for reference only; the actual product may differ slightly.

### Frame Dimensions

The following dimensions exclude the protruding buttons, joystick, side keys, and bottom feet.

- Length: 783mm
- Width: 294mm
- Height: 105mm

### Overall Dimensions

The following dimensions exclude the bottom feet.

- Length: 795mm
- Width: 309mm
- Height: 337mm

### Other Dimensions

- Button height above the acrylic panel: 7mm
- Joystick height above the acrylic panel: 105mm
- Foot thickness: 11mm
