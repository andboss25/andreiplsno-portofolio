
function terminalSetup( id, queue ) {
    setInterval(() => {
    if (i > 1) {
        $(`#${id}`).html(
            $(`#${id}`).html() +
            consoleItems[i]
        )
    } else {
        $(`#${id}`).html(consoleItems[i])
    }

    if (i< consoleItems.length - 1) {
        i++
    }
},1000)
}