import time
import ctypes
from pywinauto import Desktop


MOUSEEVENTF_LEFTDOWN = 0x0002
MOUSEEVENTF_LEFTUP = 0x0004


def hardware_click(x: int, y: int) -> None:
    ctypes.windll.user32.SetCursorPos(x, y)
    time.sleep(0.03)
    ctypes.windll.user32.mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
    time.sleep(0.03)
    ctypes.windll.user32.mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)


def main():
    deadline = time.time() + 60
    desktop = Desktop(backend='uia')

    while time.time() < deadline:
        try:
            chrome_windows = desktop.windows(class_name='Chrome_WidgetWin_1')
            for chrome in chrome_windows:
                try:
                    buttons = chrome.descendants(
                        title='Open InvystaCA', control_type='Button'
                    )
                    if not buttons:
                        continue
                    btn = buttons[0]
                    try:
                        rect = btn.rectangle()
                        cx = int((rect.left + rect.right) / 2)
                        cy = int((rect.top + rect.bottom) / 2)
                        hardware_click(cx, cy)
                    except Exception:
                        try:
                            btn.click_input()
                        except Exception:
                            pass
                    return
                except Exception:
                    continue
        except Exception:
            pass
        time.sleep(0.25)


if __name__ == '__main__':
    main()
