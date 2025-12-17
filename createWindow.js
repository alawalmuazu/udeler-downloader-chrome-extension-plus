var windowNotOpenTitle = 'Open popup window';
var windowIsOpenTitle = 'Popup window is already open. Click to focus popup.';
var popupWindowId = false; //popupWindowId can be true, false, or the popup's window Id.

chrome.action.onClicked.addListener(async function () {
    let width = 1092;
    let height = 700;

    if (popupWindowId === false) {
        popupWindowId = true; //Prevent user pressing the button multiple times.
        chrome.action.setTitle({ title: windowIsOpenTitle });

        // Get current window to center the popup relative to it
        const currentWindow = await chrome.windows.getCurrent();
        const left = Math.round(currentWindow.left + (currentWindow.width - width) / 2);
        const top = Math.round(currentWindow.top + (currentWindow.height - height) / 2);

        chrome.windows.create({
            'url': 'popup.html',
            'type': 'popup',
            'width': width,
            'height': height,
            'left': left,
            'top': top,
            'focused': true
        },
            function (win) {
                popupWindowId = win.id;
            });
        return;
    } else if (typeof popupWindowId === 'number') {
        //The window is open, and the user clicked the button.
        //Focus the window.
        chrome.windows.update(popupWindowId, { focused: true });
    }
});

chrome.windows.onRemoved.addListener(function (winId) {
    if (popupWindowId === winId) {
        chrome.action.setTitle({ title: windowNotOpenTitle });
        popupWindowId = false;
    }
});
