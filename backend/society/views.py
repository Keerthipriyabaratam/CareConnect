from rest_framework import viewsets, filters

from .models import Society, Block, Flat
from .serializers import (
    SocietySerializer,
    BlockSerializer,
    FlatSerializer,
)


class SocietyViewSet(viewsets.ModelViewSet):
    queryset = Society.objects.all()
    serializer_class = SocietySerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "city"]


class BlockViewSet(viewsets.ModelViewSet):
    queryset = Block.objects.all()
    serializer_class = BlockSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name"]


class FlatViewSet(viewsets.ModelViewSet):
    queryset = Flat.objects.all()
    serializer_class = FlatSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["flat_number"]