function showMsg(photo) {
    let message = document.getElementById("message");

    if (photo === 1) {
        message.innerHTML = "💕 This photo reminds me of your beautiful smile!";
    } 
    else if (photo === 2) {
        message.innerHTML = "✨ May all your dreams come true this year!";
    } 
    else if (photo === 3) {
        message.innerHTML = "🎂 Stay happy, stay strong, and keep shining always!";
    }
}
