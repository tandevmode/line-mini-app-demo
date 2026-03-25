// Import stylesheets
import './style.css';

// 14.2. Is mobile ?

// Body element
const body = document.querySelector("#body");

// Environment elements
const os = document.querySelector("#os");
const appLanguage = document.querySelector("#appLanguage");
const sdkVersion = document.querySelector("#sdkVersion");
const lineVersion = document.querySelector("#lineVersion");
const isInClient = document.querySelector("#isInClient");
const isLoggedIn = document.querySelector("#isLoggedIn");
const type = document.querySelector("#type");

// Profile elements
const email = document.querySelector("#email");
const userId = document.querySelector("#userId");
const pictureUrl = document.querySelector("#pictureUrl");
const displayName = document.querySelector("#displayName");
const statusMessage = document.querySelector("#statusMessage");

// Message elements
const btnSend = document.querySelector("#btnSend");
const btnShare = document.querySelector("#btnShare");

// Window elements
const btnOpenWindow = document.querySelector("#btnOpenWindow");
const btnCloseWindow = document.querySelector("#btnCloseWindow");

// QR elements
const qrCode = document.querySelector("#qrCode");
const btnScanCode = document.querySelector("#btnScanCode");

// Shortcut element
const btnShortcut = document.querySelector("#btnShortcut");

// Friendship element
const friendship = document.querySelector("#friendship");

// Authentication elements
const accessToken = document.querySelector("#accessToken");
const idToken = document.querySelector("#idToken");
const btnLogIn = document.querySelector("#btnLogIn");
const btnLogOut = document.querySelector("#btnLogOut");

// Service Message elements
const serviceMessage = document.querySelector("#serviceMessage");
const btnServiceMessage = document.querySelector("#btnServiceMessage");

// 1.1. Specify your LIFF ID
const liffId = "2009170777-KgBAbf8g";

async function main() {
  // 1.2. Initialize LIFF SDK
  await liff.init({ liffId });

  // 2.2. Call getEnviroment();
  getEnviroment();
  
  // 2.3. Try a function
  switch (liff.getOS()) {
    case "android": body.style.backgroundColor = "#eff0e9"; break;
    case "ios": body.style.backgroundColor = "#eeeeee"; break;
  }

  // 3.2. Call getUserProfile();

  // 5. Is in client ?
  if (liff.isInClient()) {
    getUserProfile();
  
    // 9.3. Display send messages button
    btnSend.style.display = "block";
  
    // 10.3. Call manageViewForLoggedInUser();
    manageViewForLoggedInUser()
  
    // 15.2. Call getFriendship();
  
    // 16.2. Call getAuthentication();
  } else {
    // 18. Bonus: Servive In-App browser
  
    // 6. Is logged in ?
    if (liff.isLoggedIn()) {
      getUserProfile();
      btnLogIn.style.display = "none";
      btnLogOut.style.display = "block";
    
      // 10.4. Call manageViewForLoggedInUser();
      manageViewForLoggedInUser();
    
      // 15.3. Call getFriendship();
    
      // 16.3. Call getAuthentication();
    } else {
      btnLogIn.style.display = "block";
      btnLogOut.style.display = "none";
    }
  }
  
  // 12.2. Display open window button
  
  // 13.2. Display close window button
}
main();

function getEnviroment() {
  // 2.1. Get environment info
  // android, ios, web
  os.append(liff.getOS());
  
  appLanguage.append(liff.getAppLanguage());
  sdkVersion.append(liff.getVersion());
  lineVersion.append(liff.getLineVersion());
  isInClient.append(liff.isInClient());
  isLoggedIn.append(liff.isLoggedIn());
  
  // utou, group, room, external, none
  type.append(liff.getContext().type);
}

async function getUserProfile() {
  // 3.1. Get basic profile
  const profile = await liff.getProfile();
  pictureUrl.src = profile.pictureUrl;
  userId.append(profile.userId);
  displayName.append(profile.displayName);
  statusMessage.append(profile.statusMessage);

  // 4. Get email
  email.append(liff.getDecodedIDToken().email);
}

function manageViewForLoggedInUser() {
  // 10.2. Display share messages button
  btnShare.style.display = "block";
  
  // 11.2. Display QR code button
  btnScanCode.style.display = "block";

  // 14.3. Display add shortcut button"

  // 17.2. Display service message button
}

btnLogIn.onclick = () => {
  // 7. Perform login
  liff.login();
}

btnLogOut.onclick = () => {
  // 8. Perform logout
  liff.logout();
  window.location.reload();
}

btnSend.onclick = async() => {
  // 9.1. Check context
  if (!["none", "external"].includes(liff.getContext()).type) {
    // 9.2. Send messages
    await liff.sendMessages([
      {
        type: "sticker",
        packageId: "1",
        stickerId: "1"
      },
      {
        type: "text",
        text: "This message was sent by sendMessages()"
      }
    ]);
    alert("Message sent");
  }
}

btnShare.onclick = async() => {
  // 10.1. Share messages
  await liff.shareTargetPicker([
    {
      type: "flex",
      altText: "This message was shared by shareTargetPicker()",
      contents: {
        type: "bubble",
        hero: {
          type: "image",
          url: "https://vos.line-scdn.net/imgs/apis/ic_mini.png",
          aspectRatio: "1:1",
          size: "full"
        }
      }
    }
  ]);
}

btnScanCode.onclick = async() => {
  // 11.1. QR code reader
  const result = await liff.scanCodeV2();
  qrCode.append(result.value);
}

btnOpenWindow.onclick = () => {
  // 12.1. Open window
}

btnCloseWindow.onclick = () => {
  // 13.1. Close window
}

btnShortcut.onclick = async() => {
  // 14.1. Add shortcut (Verified MINI App)
}

async function getFriendship() {
  // 15.1. Get friendship
}

function getAuthentication() {
  // 16.1. Get authentication info
}

btnServiceMessage.onclick = async() => {
  // 17.1. Request Service Message API
}
