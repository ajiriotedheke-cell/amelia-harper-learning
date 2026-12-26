#include "OceanAdventurePickup.h"
#include "OceanAdventureGameMode.h"
#include "Components/SphereComponent.h"
#include "Components/StaticMeshComponent.h"
#include "GameFramework/Pawn.h"
#include "Kismet/GameplayStatics.h"

AOceanAdventurePickup::AOceanAdventurePickup()
{
    PrimaryActorTick.bCanEverTick = false;
    Trigger = CreateDefaultSubobject<USphereComponent>(TEXT("Trigger"));
    SetRootComponent(Trigger);
    Trigger->InitSphereRadius(190.0f);
    Trigger->SetCollisionProfileName(TEXT("OverlapAllDynamic"));
    Trigger->SetGenerateOverlapEvents(true);
    Visual = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Visual"));
    Visual->SetupAttachment(Trigger);
    Visual->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}
void AOceanAdventurePickup::BeginPlay()
{
    Super::BeginPlay();
    Trigger->OnComponentBeginOverlap.AddDynamic(this, &AOceanAdventurePickup::HandleOverlap);
}
void AOceanAdventurePickup::HandleOverlap(UPrimitiveComponent*, AActor* OtherActor, UPrimitiveComponent*, int32, bool, const FHitResult&)
{
    if (!Cast<APawn>(OtherActor)) return;
    if (AOceanAdventureGameMode* GM = Cast<AOceanAdventureGameMode>(UGameplayStatics::GetGameMode(this)))
    {
        if (PickupKind == EOceanPickupKind::Discovery) GM->RegisterDiscovery(DiscoveryId);
        else GM->AddGold(GoldValue);
    }
    if (bDestroyOnCollect) Destroy();
}