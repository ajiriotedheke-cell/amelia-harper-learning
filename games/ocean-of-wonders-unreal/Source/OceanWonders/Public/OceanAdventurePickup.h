#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "OceanAdventurePickup.generated.h"

class USphereComponent;
class UStaticMeshComponent;
class UPrimitiveComponent;

UENUM(BlueprintType)
enum class EOceanPickupKind : uint8 { Discovery, Gold };

UCLASS()
class OCEANWONDERS_API AOceanAdventurePickup : public AActor
{
    GENERATED_BODY()
public:
    AOceanAdventurePickup();
protected:
    virtual void BeginPlay() override;
    UFUNCTION()
    void HandleOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComponent, int32 OtherBodyIndex, bool bFromSweep,
        const FHitResult& SweepResult);
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly)
    TObjectPtr<USphereComponent> Trigger;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly)
    TObjectPtr<UStaticMeshComponent> Visual;
public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Pickup")
    EOceanPickupKind PickupKind = EOceanPickupKind::Discovery;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Pickup", meta=(EditCondition="PickupKind == EOceanPickupKind::Gold"))
    int32 GoldValue = 10;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Pickup")
    FName DiscoveryId = NAME_None;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Pickup")
    bool bDestroyOnCollect = true;
};