export interface SceneHandle { destroy(): void; seek?(t: number): void; play?(): void; pause?(): void }
export interface SceneModule { mount(el: HTMLElement, opts?: Record<string, unknown>): SceneHandle; themes?: unknown; loop?: number }
