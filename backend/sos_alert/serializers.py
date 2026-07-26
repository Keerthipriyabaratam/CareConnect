from rest_framework import serializers
from geopy.geocoders import Nominatim

from .models import (
    EmergencyCategory,
    SOSAlert,
    ResponseTimeWindow,
)


class EmergencyCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = EmergencyCategory
        fields = "__all__"


class SOSAlertSerializer(serializers.ModelSerializer):
    resident_name = serializers.CharField(
        source="resident.username",
        read_only=True
    )

    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    class Meta:
        model = SOSAlert
        fields = "__all__"

    def validate(self, attrs):
        print("Incoming Data:", attrs)
        return attrs

    def create(self, validated_data):
        latitude = validated_data.get("latitude")
        longitude = validated_data.get("longitude")

        try:
            geolocator = Nominatim(user_agent="careconnect")
            location = geolocator.reverse(
                f"{latitude}, {longitude}",
                exactly_one=True,
                timeout=10,
            )

            if location:
                validated_data["address"] = location.address
            else:
                validated_data["address"] = "Address not found"

        except Exception as e:
            print("Geocoder Error:", str(e))
            validated_data["address"] = "Unable to fetch address"

        return super().create(validated_data)


class ResponseTimeWindowSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResponseTimeWindow
        fields = "__all__"