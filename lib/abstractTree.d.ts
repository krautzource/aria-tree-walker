/**
 * Extracts the abstract tree from the DOM node (or a descendant) with data-owns.
 * @param {HTMLElement} node The target node.
 * @returns {abstractTree} The abstract tree that stores the relevant (subtree) structure.
 */
export declare const extractAbstractTree: (node: HTMLElement) => abstractTree;
/**
 * The basic tree for the light walker.
 */
declare class abstractNode {
    domnode: HTMLElement;
    visible: boolean;
    name: string | null;
    parent: any;
    children: any[];
    /**
     * @constructor
     * @param {HTMLElement} node
     */
    constructor(node: HTMLElement);
}
declare class abstractTree {
    root: abstractNode;
    active: abstractNode;
    /**
     *
     * @param {abstractNode} root
     */
    constructor(root: abstractNode);
    up(): void;
    down(): void;
    left(): void;
    right(): void;
    /**
     *
     * @param {abstractNode} abstractNode
     * @param {Function} filterfuncton - to test if abstractNode is a match for the search
     * @param {Boolean} inReverse - if true, search children in reverse order
     * @returns
     */
    search(abstractNode: abstractNode, filterfuncton: Function, inReverse?: boolean): any;
    /**
     *
     * @param {abstractNode} abstractNode
     * @param {String} name - the name of a descendant abstractNode
     * @returns
     */
    findByName(abstractNode: abstractNode, name: string): any;
    /**
     * Finds the next visible "cousin" node (which may be a sibling)
     * @param {abstractNode} abstractNode
     * @param {Boolean} inReverse - move left/right
     * @returns
     */
    findNextVisibleCousin(abstractNode: abstractNode, inReverse?: boolean): abstractNode;
}
export {};
