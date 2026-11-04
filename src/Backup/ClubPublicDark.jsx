import ClubPublicStyle from "./ClubPublicStyle";

const THEME = {
    accent: "#A4401B",
    text: "#E7EFF2",
    picInfo: "#4485AA99",
    secondary: '#999999',
    pic: '#4485AA33',
    primary: "#4485AA",
    background: "#111111",    
};

function ClubPublicDark() {
    return <ClubPublicStyle theme={THEME} />;
}

export default ClubPublicDark;
