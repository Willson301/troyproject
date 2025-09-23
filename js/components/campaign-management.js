function initCampaignManagementComponent() {
  if (typeof updateStatistics === "function") {
    updateStatistics();
  }
  document.querySelectorAll(".stat-card").forEach((card) => {
    card.addEventListener("click", function () {
      const status = this.getAttribute("data-status");
      if (typeof filterCampaigns === "function") {
        filterCampaigns(status);
      }
    });
  });
  const si = document.getElementById("search-input");
  const sb = document.getElementById("search-btn");
  const rb = document.getElementById("reset-btn");
  if (sb && si) {
    sb.addEventListener(
      "click",
      () =>
        typeof searchCampaigns === "function" &&
        searchCampaigns(si.value.toLowerCase())
    );
  }
  if (rb && si) {
    rb.addEventListener("click", () => {
      si.value = "";
      if (typeof filterCampaigns === "function") {
        filterCampaigns("all");
      }
    });
  }
  if (si) {
    si.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        if (typeof searchCampaigns === "function") {
          searchCampaigns(this.value.toLowerCase());
        }
      }
    });
  }
}
