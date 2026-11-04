import ClubPublicStyle from "./ClubPublicStyle";

const THEME = {
    accent: "#39994B",
    text: "#D13737",
    picInfo: "#DD975799",
    secondary: '#467FDB',
    pic: '#DD975733',
    primary: "#DD9757",
    background: "#FFFFFF",    
};

function ClubPublicBlue() {
    return <ClubPublicStyle theme={THEME} />;
}

export default ClubPublicBlue;
