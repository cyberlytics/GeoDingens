// -----------------------------------------------------------------------------------------------
//  Project: Geodingens
//  File: IRepository.ts
//  Authors: Viktor Hense, Johannes Lindner, Lukas Mrosek
// -----------------------------------------------------------------------------------------------

/**
 * Interface provides standard functions for repositores
 */
export interface IRepository<T> {

    getAll (): T[]
    create (item: T): void
    delete (item: T): void
}