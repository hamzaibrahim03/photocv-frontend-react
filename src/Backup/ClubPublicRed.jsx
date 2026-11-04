import ClubPublicStyle from "./ClubPublicStyle";

const THEME = {
    accent: "#D03501",
    text: "#343B3C",
    picInfo: "#10838999",
    secondary: '#C5D1D8',
    pic: '#10838933',
    primary: "#F62F14",
    background: "#F3F5F5",    
};

function ClubPublicRed() {
    return <ClubPublicStyle theme={THEME} />;
}

export default ClubPublicRed;
