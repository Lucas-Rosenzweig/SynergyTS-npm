import Entity from "./Entity";

export default class DiffManager {

    private original: { [key: string]: { [key: string]: any } } = {};

    public persistOriginal(entity: Entity,entityJson: { [key: string]: any }): void {
        this.original[this.getCacheKey(entity)] = entity.toJson();
    }

    public computeDiff(entity: Entity): { [key: string]: any } {
        const original = this.original[this.getCacheKey(entity)];
        const current = entity.toJson();
        return this.diff(original,current);
    }

    private getCacheKey(entity: Entity) {
        return entity.constructor.name+"-"+entity.getId();
    }

    private diff(original: { [key: string]: any },current: { [key: string]: any }): { [key: string]: any } {
        if(!original) {
            return current;
        }

        let diff: { [key: string]: any } = {};
        let keys = new Set<string>([...Object.keys(original), ...Object.keys(current)]);
        for(let key of keys) {
            if(key.startsWith('_')) {
                continue;
            }
            if(key === 'id') {
                continue;
            }

            let c = current[key] ? current[key] : null;
            let o = original[key] ? original[key] : null;
            //On stringify les objets pour comparer leurs contenus plutôt que leurs references
            if(c instanceof Object) c = JSON.stringify(Object.assign({}, c));
            if(o instanceof Object) o = JSON.stringify(Object.assign({}, o));

            if(c !== o) {
                // console.log('diff',key,c,o)
              diff[key] = current[key] ? current[key] : null;
            }
            // else {
            //     console.log('same',key,c,o)
            // }
        }
        return diff;
    }
}
