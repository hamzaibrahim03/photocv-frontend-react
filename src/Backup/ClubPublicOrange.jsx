import ClubPublicStyle from "./ClubPublicStyle";

const THEME = {
    accent: "#39994B",
    text: "#333333",
    picInfo: "#DD975799",
    secondary: '#467FDB',
    pic: '#DD975733',
    primary: "#DD9757",
    background: "#FFFFFF",    
};

function ClubPublicOrange() {
    return <ClubPublicStyle theme={THEME} />;
}

export default ClubPublicOrange;
