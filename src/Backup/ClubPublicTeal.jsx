import ClubPublicStyle from "./ClubPublicStyle";

const THEME = {
    joinBtn: "#e8914a",
    barBg: "#3fa34d",
    barText: "#fff",
    panelA: "#fdeee0",
    panelB: "#e6f2ea",
    interactionsBg: "#2f7d4f",
    interactionsText: "#fff",
    ctaBg: "#2f7d4f",
    ctaText: "#fff",
};

function ClubPublicTeal() {
    return <ClubPublicStyle theme={THEME} />;
}

export default ClubPublicTeal;
