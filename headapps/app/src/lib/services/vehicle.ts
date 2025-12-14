import { memo } from "react";
import { Vehicle } from "../types/vehicle";
import { memoryDatabase } from "../database/memory";

export class VehicleService {

  all(): Vehicle[]{
    return memoryDatabase.vehicles;
  }

  add(vehicle: Vehicle): void {
    memoryDatabase.vehicles.push(vehicle);
  }
  
}