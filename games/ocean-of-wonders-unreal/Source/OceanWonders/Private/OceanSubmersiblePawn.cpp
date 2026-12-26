#include "OceanSubmersiblePawn.h"
#include "Camera/CameraComponent.h"
#include "Components/StaticMeshComponent.h"
#include "GameFramework/FloatingPawnMovement.h"
#include "GameFramework/SpringArmComponent.h"
#include "GameFramework/PlayerInput.h"

AOceanSubmersiblePawn::AOceanSubmersiblePawn()
{
    PrimaryActorTick.bCanEverTick = false;
    SceneRoot = CreateDefaultSubobject<USceneComponent>(TEXT("SceneRoot"));
    SetRootComponent(SceneRoot);

    CapsuleBody = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("CapsuleBody"));
    CapsuleBody->SetupAttachment(SceneRoot);
    CapsuleBody->SetCollisionProfileName(TEXT("Pawn"));
    CapsuleBody->SetSimulatePhysics(false);
    CapsuleBody->SetGenerateOverlapEvents(true);

    CameraBoom = CreateDefaultSubobject<USpringArmComponent>(TEXT("CameraBoom"));
    CameraBoom->SetupAttachment(SceneRoot);
    CameraBoom->TargetArmLength = 850.0f;
    CameraBoom->SetRelativeLocation(FVector(0.0f, 0.0f, 180.0f));
    CameraBoom->bEnableCameraLag = true;
    CameraBoom->CameraLagSpeed = 3.0f;
    CameraBoom->bUsePawnControlRotation = false;

    FollowCamera = CreateDefaultSubobject<UCameraComponent>(TEXT("FollowCamera"));
    FollowCamera->SetupAttachment(CameraBoom, USpringArmComponent::SocketName);
    FollowCamera->SetFieldOfView(72.0f);

    Movement = CreateDefaultSubobject<UFloatingPawnMovement>(TEXT("Movement"));
    Movement->MaxSpeed = 1150.0f;
    Movement->Acceleration = 520.0f;
    Movement->Deceleration = 700.0f;
    Movement->TurningBoost = 4.0f;

    AutoPossessPlayer = EAutoReceiveInput::Player0;
}

void AOceanSubmersiblePawn::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)
{
    Super::SetupPlayerInputComponent(PlayerInputComponent);
    check(PlayerInputComponent);
    PlayerInputComponent->BindAxis(TEXT("MoveForward"), this, &AOceanSubmersiblePawn::MoveForward);
    PlayerInputComponent->BindAxis(TEXT("Strafe"), this, &AOceanSubmersiblePawn::Strafe);
    PlayerInputComponent->BindAxis(TEXT("MoveVertical"), this, &AOceanSubmersiblePawn::MoveVertical);
    PlayerInputComponent->BindAxis(TEXT("Turn"), this, &AOceanSubmersiblePawn::Turn);
    PlayerInputComponent->BindAxis(TEXT("LookUp"), this, &AOceanSubmersiblePawn::LookUp);
}

void AOceanSubmersiblePawn::MoveForward(float Value)
{
    if (!FMath::IsNearlyZero(Value)) AddMovementInput(GetActorForwardVector(), Value);
}
void AOceanSubmersiblePawn::Strafe(float Value)
{
    if (!FMath::IsNearlyZero(Value)) AddMovementInput(GetActorRightVector(), Value);
}
void AOceanSubmersiblePawn::MoveVertical(float Value)
{
    if (!FMath::IsNearlyZero(Value)) AddMovementInput(FVector::UpVector, Value * VerticalSpeed);
}
void AOceanSubmersiblePawn::Turn(float Value)
{
    if (!FMath::IsNearlyZero(Value)) AddActorLocalRotation(FRotator(0.0f, Value * TurnRate * GetWorld()->GetDeltaSeconds(), 0.0f));
}
void AOceanSubmersiblePawn::LookUp(float Value)
{
    if (!FMath::IsNearlyZero(Value)) CameraBoom->AddRelativeRotation(FRotator(Value * 35.0f * GetWorld()->GetDeltaSeconds(), 0.0f, 0.0f));
}