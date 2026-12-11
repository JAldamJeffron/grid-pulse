from pydantic import BaseModel, Field, field_validator
from typing import List, Optional


class LayerBase(BaseModel):
    name: str
    sequence: int
    planned_duration_days: int
    actual_duration_days: Optional[int] = None
    planned_monthly_workload: float
    completed_workload: float


class Layer(LayerBase):
    id: int
    project_id: int
    class Config:
        from_attributes = True


class ProjectBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=200, description="Project name")
    terrain_type: str = Field(..., pattern="^(Plain|Hilly|Mountainous|Coastal|Urban)$", description="Terrain type")
    initial_budget: float = Field(..., gt=0, description="Initial budget in INR")


class Project(ProjectBase):
    id: int
    revised_cost: Optional[float] = None
    layers: List[Layer] = []
    class Config:
        from_attributes = True


class WhatIfPredictionInput(BaseModel):
    project_id: int = Field(..., gt=0, description="Project ID")
    weather_adds_days: int = Field(default=0, ge=0, le=365, description="Additional days due to weather (0-365)")
    cost_increase_percent: float = Field(default=0.0, ge=0.0, le=100.0, description="Cost increase percentage (0-100)")
    terrain_multiplier: float = Field(default=1.0, ge=1.0, le=5.0, description="Terrain difficulty multiplier (1.0-5.0)")
    vendor_supply_reduction_percent: float = Field(default=0.0, ge=0.0, le=100.0, description="Vendor supply reduction percentage (0-100)")

    @field_validator('project_id')
    @classmethod
    def validate_project_id(cls, v):
        if v <= 0:
            raise ValueError('project_id must be positive')
        return v

    @field_validator('weather_adds_days')
    @classmethod
    def validate_weather(cls, v):
        if not isinstance(v, int):
            raise ValueError('weather_adds_days must be an integer')
        return v