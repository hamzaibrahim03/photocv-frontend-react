import ClubPublicStyle from "./ClubPublicStyle";

const THEME = {
    accent: "#A8763E",
    text: "#3C5443",
    picInfo: "#A8763E99",
    secondary: '#2A2323',
    pic: '#A8763E33',
    primary: "#7CAD8B",
    background: "#F1F1F1",    
};

function ClubPublicGreen() {
    return <ClubPublicStyle theme={THEME} />;
}

export default ClubPublicGreen;
