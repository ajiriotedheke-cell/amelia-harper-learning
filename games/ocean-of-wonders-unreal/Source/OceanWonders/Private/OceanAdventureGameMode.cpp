#include "OceanAdventureGameMode.h"
#include "OceanSubmersiblePawn.h"

AOceanAdventureGameMode::AOceanAdventureGameMode()
{
    DefaultPawnClass = AOceanSubmersiblePawn::StaticClass();
}

void AOceanAdventureGameMode::RegisterDiscovery(FName DiscoveryId)
{
    if (DiscoveryId.IsNone() || RegisteredDiscoveryIds.Contains(DiscoveryId)) return;
    RegisteredDiscoveryIds.Add(DiscoveryId);
    DiscoveriesFound = RegisteredDiscoveryIds.Num();
    OnAdventureProgressChanged();
}
void AOceanAdventureGameMode::AddGold(int32 Amount)
{
    GoldCollected = FMath::Max(0, GoldCollected + Amount);
    OnAdventureProgressChanged();
}
void AOceanAdventureGameMode::CompleteCastleObjective()
{
    if (bAdventureCompleted) return;
    bAdventureCompleted = true;
    OnAdventureProgressChanged();
    OnAdventureCompleted();
}