buttonClicksRemaining = 10

function ButtonClicked(){
    buttonClicksRemaining--
    if (buttonClicksRemaining <= 0) {
        document.getElementById("buttonText").innerText = "This Layer is currently complete(?). Good job."
        document.getElementById("answer").innerText = "Minecraft/[pollinating_sandboxes].html"
        document.getElementById("fb").innerText = "Do you like snuggling with fluffy boys?"
    }
}
