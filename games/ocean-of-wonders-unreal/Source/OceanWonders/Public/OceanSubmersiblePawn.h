#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Pawn.h"
#include "OceanSubmersiblePawn.generated.h"

class UStaticMeshComponent;
class USpringArmComponent;
class UCameraComponent;
class UFloatingPawnMovement;

/** Player-controlled underwater capsule. Art meshes are assigned in the Unreal Editor. */
UCLASS()
class OCEANWONDERS_API AOceanSubmersiblePawn : public APawn
{
    GENERATED_BODY()
public:
    AOceanSubmersiblePawn();
    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override;

protected:
    void MoveForward(float Value);
    void Strafe(float Value);
    void MoveVertical(float Value);
    void Turn(float Value);
    void LookUp(float Value);

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Submersible")
    TObjectPtr<USceneComponent> SceneRoot;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Submersible")
    TObjectPtr<UStaticMeshComponent> CapsuleBody;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Submersible")
    TObjectPtr<USpringArmComponent> CameraBoom;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Submersible")
    TObjectPtr<UCameraComponent> FollowCamera;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Submersible")
    TObjectPtr<UFloatingPawnMovement> Movement;

public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Submersible|Handling")
    float VerticalSpeed = 0.65f;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Submersible|Handling")
    float TurnRate = 65.0f;
};