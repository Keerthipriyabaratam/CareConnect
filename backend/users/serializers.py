from rest_framework import serializers
from .models import User, Device


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "password",
            "role",
            "flat_number",
            "resident_username",
            "skills",
            "shift",
            "society",
            "block",
            "flat",
            "approval_status",
        ]

    def validate(self, data):

        role = data.get("role")

        if role == "RESIDENT" and not data.get("flat_number"):
            raise serializers.ValidationError({
                "flat_number": "Flat Number is required for Resident."
            })

        if role == "GUARDIAN" and not data.get("resident_username"):
            raise serializers.ValidationError({
                "resident_username": "Resident Username is required."
            })

        if role == "VOLUNTEER" and not data.get("skills"):
            raise serializers.ValidationError({
                "skills": "Skills are required."
            })

        if role == "SECURITY" and not data.get("shift"):
            raise serializers.ValidationError({
                "shift": "Shift is required."
            })

        return data

    def create(self, validated_data):

        password = validated_data.pop("password")

        user = User(**validated_data)

        user.set_password(password)

        user.save()

        return user


class ResidentSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "role",
            "society",
            "block",
            "flat",
            "approval_status",
        ]


class ResidentApprovalSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "approval_status",
        ]


class VerifyEmailSerializer(serializers.Serializer):

    email = serializers.EmailField()


# ==========================================
# DEVICE SERIALIZER (NEW)
# ==========================================

class DeviceSerializer(serializers.ModelSerializer):

    class Meta:
        model = Device
        fields = [
            "id",
            "user",
            "fcm_token",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "created_at",
        ]
        read_only_fields = [
        "id",
       "approval_status",
        ]
        # ==========================================
# VOLUNTEER AVAILABILITY SERIALIZER
# ==========================================

class VolunteerAvailabilitySerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "is_available",
        ]
        read_only_fields = [
            "id",
            "username",
        ]