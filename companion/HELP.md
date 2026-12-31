# Avolites Ai

Controls up to four layers of an Avolites Ai media server over Art-Net.

## Setup

In the system settings of Ai, turn on Art-Net, select the right network adapter and use the **100ch** mode. Allow Art-Net in the firewall of the server.

![System settings](images/SystemSettings.png)

On each layer, turn on Art-Net, set the universe to the one in this connection, and set the first channel:

| Layer | Channel |
| ----- | ------- |
| 1     | 1       |
| 2     | 101     |
| 3     | 201     |
| 4     | 301     |

![Layer settings](images/LayerSettings.png)

## Configuration

- **Address**: the IP address or hostname of the Ai server.
- **Universe**: 0 to 63. Use the same one in Ai.

## Actions

- **File**: selects a file by its directory and number.
- **Play** (once, loop or bounce), **Pause** and **Stop**
- **Intensity**: can also set the other layers to 0.
- **Speed**, **Strobe**, **Volume** and **Color**

## Good to know

- This connection sends all channels of its four layers every second, so don't control the same channels from a lighting desk.
- Art-Net has no answers. The connection shows OK even if the server is off, and buttons can't show what is playing.
- After Companion starts, all layers are sent with full intensity, white and no file, until you use an action.
