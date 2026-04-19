function checkProfitLoss(cp, sp) {
    if (sp > cp) return `Profit: ${sp - cp}`;
    if (cp > sp) return `Loss: ${cp - sp}`;
    return "No Profit, No Loss";
}