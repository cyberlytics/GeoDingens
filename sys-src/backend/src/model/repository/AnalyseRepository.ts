import {IRepository} from "./IRepository";
import {Analyse} from "../datamodel/Analyse";
import {User} from "../datamodel/User";
import {Data} from "../datamodel/Data";

/**
 * Holds a list of all users
 */
export class AnalyseRepository implements IRepository<Analyse> {

    // singleton
    protected static instance: AnalyseRepository;

    private analyses: Analyse[];

    public constructor() {
        AnalyseRepository.instance = this;

        this.analyses = [];
    }

    /**
     * Getter for singleton
     */
    static get Instance(): AnalyseRepository {
        return AnalyseRepository.instance;
    }
    /**
     * Add analyse to analyses list
     */
    create(analyse: Analyse): void {
        this.analyses.push(analyse);
    }

    delete(analyse : Analyse): void {
        this.analyses.splice(
            this.analyses.indexOf(analyse), 1)
    }

    /**
     * Returns a list with all users
     */
    getAll(): Analyse[] {
        return this.analyses;
    }
    getAnalysebyId(id : string) : Analyse {
        for (let element of this.analyses) {
            if (element.Id == id) {
                return element
            }
        }
        return new Analyse("",new User(), "");
    }
}