#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "OceanAdventureGameMode.generated.h"

UCLASS()
class OCEANWONDERS_API AOceanAdventureGameMode : public AGameModeBase
{
    GENERATED_BODY()
public:
    AOceanAdventureGameMode();
    UFUNCTION(BlueprintCallable, Category="Adventure")
    void RegisterDiscovery(FName DiscoveryId);
    UFUNCTION(BlueprintCallable, Category="Adventure")
    void AddGold(int32 Amount);
    UFUNCTION(BlueprintCallable, Category="Adventure")
    void CompleteCastleObjective();

    UPROPERTY(BlueprintReadOnly, Category="Adventure")
    int32 DiscoveriesFound = 0;
    UPROPERTY(BlueprintReadOnly, Category="Adventure")
    int32 GoldCollected = 0;
    UPROPERTY(BlueprintReadOnly, Category="Adventure")
    bool bAdventureCompleted = false;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="Adventure")
    int32 DiscoveriesRequired = 3;

    UFUNCTION(BlueprintImplementableEvent, Category="Adventure|UI")
    void OnAdventureProgressChanged();
    UFUNCTION(BlueprintImplementableEvent, Category="Adventure|UI")
    void OnAdventureCompleted();
private:
    UPROPERTY()
    TSet<FName> RegisteredDiscoveryIds;
};