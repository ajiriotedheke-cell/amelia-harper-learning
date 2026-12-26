#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "OceanCastleGoal.generated.h"
class USphereComponent;
class UStaticMeshComponent;
class UPrimitiveComponent;

UCLASS()
class OCEANWONDERS_API AOceanCastleGoal : public AActor
{
    GENERATED_BODY()
public:
    AOceanCastleGoal();
protected:
    UFUNCTION()
    void HandleOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComponent, int32 OtherBodyIndex, bool bFromSweep,
        const FHitResult& SweepResult);
    UPROPERTY(VisibleAnywhere)
    TObjectPtr<USphereComponent> GoalTrigger;
    UPROPERTY(VisibleAnywhere)
    TObjectPtr<UStaticMeshComponent> CastleVisual;
public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Goal")
    bool bRequireAllDiscoveries = true;
};