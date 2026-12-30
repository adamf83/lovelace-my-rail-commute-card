/** The claims sensor exposes `entry_id`; older integrations don't, so fall back to the entity registry. */
export function resolveDelayRepayEntryId(dr, hass) {
  const fromAttrs = dr && dr.attrs && dr.attrs.entry_id;
  if (fromAttrs) return fromAttrs;
  const id = dr && dr.entityId;
  const reg = hass && hass.entities && id ? hass.entities[id] : null;
  return (reg && reg.config_entry_id) || null;
}
