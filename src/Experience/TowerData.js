import Experience from './Experience.js'

export default class TowerData 
{
    constructor(rawData) 
    {   
        this.raw = rawData;
        this.highestUnit = 0;
        this.lowestUnit = 999;
        this.unitCount = 0;
        let averageUnitHeightSum = 0;
        for (const unit of this.raw.units) {
            this.unitCount++;
            averageUnitHeightSum += unit.mount_height;
            if (unit.mount_height > this.highestUnit) {
                this.highestUnit = unit.mount_height;
            }
            if (unit.mount_height < this.lowestUnit) {
                this.lowestUnit = unit.mount_height;
            }
        }
        this.poleHeight = this.highestUnit + 1.5;
        this.averageUnitHeight = averageUnitHeightSum / this.unitCount;
    }

}

