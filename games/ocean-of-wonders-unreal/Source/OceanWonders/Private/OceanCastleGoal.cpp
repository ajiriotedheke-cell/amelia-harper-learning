#include "OceanCastleGoal.h"
#include "OceanAdventureGameMode.h"
#include "Components/SphereComponent.h"
#include "Components/StaticMeshComponent.h"
#include "GameFramework/Pawn.h"
#include "Kismet/GameplayStatics.h"

AOceanCastleGoal::AOceanCastleGoal()
{
    PrimaryActorTick.bCanEverTick = false;
    GoalTrigger = CreateDefaultSubobject<USphereComponent>(TEXT("CastleGoalTrigger"));
    SetRootComponent(GoalTrigger);
    GoalTrigger->InitSphereRadius(700.0f);
    GoalTrigger->SetCollisionProfileName(TEXT("OverlapAllDynamic"));
    CastleVisual = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("CastleVisual"));
    CastleVisual->SetupAttachment(GoalTrigger);
    CastleVisual->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}
void AOceanCastleGoal::HandleOverlap(UPrimitiveComponent*, AActor* OtherActor, UPrimitiveComponent*, int32, bool, const FHitResult&)
{
    if (!Cast<APawn>(OtherActor)) return;
    if (AOceanAdventureGameMode* GM = Cast<AOceanAdventureGameMode>(UGameplayStatics::GetGameMode(this)))
    {
        if (!bRequireAllDiscoveries || GM->DiscoveriesFound >= GM->DiscoveriesRequired)
            GM->CompleteCastleObjective();
    }
}
