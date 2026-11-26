// Sanitized, representative excerpt. The production repository is private.
// Context: "1. Render features from network capabilities" in README.md

type NetworkCapabilities = {
  discovery: boolean;
  launch: boolean;
  directTrade: boolean;
  portfolio: boolean;
};

type ProductNetwork = {
  id: string;
  label: string;
  capabilities: NetworkCapabilities;
};

function NetworkActions({ network }: { network: ProductNetwork }) {
  return (
    <nav>
      {network.capabilities.discovery && <FeedAction />}
      {network.capabilities.launch && <LaunchAction />}
      {network.capabilities.directTrade && <TradeAction />}
    </nav>
  );
}
