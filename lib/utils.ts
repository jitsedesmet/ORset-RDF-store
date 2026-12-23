// eslint-disable-next-line import/no-nodejs-modules
import type { EventEmitter } from 'node:events';
import type { Term } from '@rdfjs/types';

export function eventToPromise(event: EventEmitter): Promise<void> {
  return new Promise((resolve, reject) =>
    event.on('end', resolve).on('error', reject));
}

/**
 * Stamps a removed add-tag with its removal time.
 * @param addTag UUID of the removed add-tag
 * @param removedAt time of the removal
 * @return lexical form of a {@link CRDT.DT_STAMP_UUID} literal
 */
export function stampTag(addTag: string, removedAt: Date): string {
  return `${addTag}--${removedAt.toISOString()}`;
}

/**
 * Splits a remove-tag into the parts provided to {@link stampTag}.
 * @param removeTag lexical form of a {@link CRDT.DT_UUID} or {@link CRDT.DT_STAMP_UUID} literal
 * @return UUID of the removed add-tag, and its removal time in epoch milliseconds or NaN when it has no valid stamp
 */
export function parseRemoveTag(removeTag: string): { addTag: string; removedAt: number } {
  const [ addTag, stamp ] = removeTag.split('--');
  return { addTag, removedAt: Date.parse(stamp) };
}

export const prefixCrdt = 'https://rdf-set-crdt.knows.idlab.ugent.be/';

/**
 * <> a CRDT:container .
 *
 * :a :b :c .
 * [] CRDT:tagging <<( :a :b :c )>> ;
 *    CRDT:add "10591359-7b29-44f1-99df-e2e2bbf53adc"^^CRDT:uuid
 *    CRDT:delete "b4074a77-f529-4bfc-95f5-008b2f777261--2010-06-21T11:28:01.000Z"^^CRDT:stamp-uuid
 *    CRDT:delete "c269c6ec-b9b5-487e-aa93-f118b5af6842"^^CRDT:uuid
 */
export enum CRDT {
  CONTAINER = `https://rdf-set-crdt.knows.idlab.ugent.be/container`,
  TAGGING = `https://rdf-set-crdt.knows.idlab.ugent.be/tagging`,
  ADD = `https://rdf-set-crdt.knows.idlab.ugent.be/add`,
  DELETE = `https://rdf-set-crdt.knows.idlab.ugent.be/delete`,
  DT_UUID = `https://rdf-set-crdt.knows.idlab.ugent.be/uuid`,
  // When nodes agree that everyone should sink every T seconds, you can remove gravestones older than 2T:
  // Worst case, B syncs, A add and syncs, then removes;
  // T after sync B: B syncs and sees A's add, afterward, A syncs the delete (now T old)
  // T after last B sync: B now sees the remove of A even-though it happened 2T ago.
  // A sufficient grace period is needed to cover clock drift and Web latency: we can only delete after 2T + X.
  // Constructed as `${uuid}--${xsd-dateTime-lexical}`: https://www.w3.org/TR/xmlschema-2/#dateTime
  DT_STAMP_UUID = `https://rdf-set-crdt.knows.idlab.ugent.be/stamp-uuid`,
}

export function termString(term: Term): string {
  // Works since no termType is a prefix of another termType
  return `${term.termType}${term.value}`;
}

export function attachEvent(from: EventEmitter, to: EventEmitter): void {
  from.on('data', data => to.emit('data', data));
  from.on('error', error => to.emit('error', error));
  from.on('end', () => to.emit('end'));
}
