// bytes 324493-326775 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
var rm = class extends ml {
  static get type() {
    return `BufferAttributeNode`;
  }
  constructor(e, t = null, n = 0, r = 0) {
    (super(e, t),
      (this.isBufferNode = !0),
      (this.bufferType = t),
      (this.bufferStride = n),
      (this.bufferOffset = r),
      (this.usage = ft),
      (this.instanced = !1),
      (this.attribute = null),
      (this.global = !0),
      e &&
        e.isBufferAttribute === !0 &&
        e.itemSize <= 4 &&
        ((this.attribute = e), (this.usage = e.usage), (this.instanced = e.isInstancedBufferAttribute)));
  }
  getHash(e) {
    let t;
    if (this.bufferStride === 0 && this.bufferOffset === 0) {
      let n = e.globalCache.getData(this.value);
      (n === void 0 && ((n = { node: this }), e.globalCache.setData(this.value, n)), (t = n.node.id));
    } else t = this.id;
    return String(t);
  }
  generateNodeType(e) {
    return (
      this.bufferType === null && (this.bufferType = e.getTypeFromAttribute(this.attribute)),
      this.bufferType
    );
  }
  setup(e) {
    if (this.attribute !== null) return;
    let t = this.getNodeType(e),
      n = e.getTypeLength(t),
      r = this.value,
      i = this.bufferStride || n,
      a = this.bufferOffset,
      o;
    o = r.isInterleavedBuffer === !0 ? r : r.isBufferAttribute === !0 ? nm(r.array, i) : nm(r, i);
    let s = new gi(o, n, a);
    (o.setUsage(this.usage),
      (this.attribute = s),
      (this.attribute.isInstancedBufferAttribute = this.instanced));
  }
  generate(e) {
    let t = this.getNodeType(e),
      n = e.context.nodeName;
    n !== void 0 && delete e.context.nodeName;
    let r = e.getBufferAttributeFromNode(this, t, n),
      i = e.getPropertyName(r),
      a = null;
    if (e.shaderStage === `vertex` || e.shaderStage === `compute`) ((this.name = i), (a = i));
    else {
      let r;
      (n && (r = n + `Varying`), (a = Lp(this, r).build(e, t)));
    }
    return a;
  }
  getInputType() {
    return `bufferAttribute`;
  }
  setUsage(e) {
    return (
      (this.usage = e),
      this.attribute && this.attribute.isBufferAttribute === !0 && (this.attribute.usage = e),
      this
    );
  }
  setInstanced(e) {
    return ((this.instanced = e), this);
  }
};
function im(e, t = null, n = 0, r = 0, i = ft, a = !1) {
  return t === `mat3` || (t === null && e.itemSize === 9)
    ? Du(
        new rm(e, `vec3`, 9, 0).setUsage(i).setInstanced(a),
        new rm(e, `vec3`, 9, 3).setUsage(i).setInstanced(a),
        new rm(e, `vec3`, 9, 6).setUsage(i).setInstanced(a),
      )
    : t === `mat4` || (t === null && e.itemSize === 16)
      ? Ou(
          new rm(e, `vec4`, 16, 0).setUsage(i).setInstanced(a),
          new rm(e, `vec4`, 16, 4).setUsage(i).setInstanced(a),
          new rm(e, `vec4`, 16, 8).setUsage(i).setInstanced(a),
          new rm(e, `vec4`, 16, 12).setUsage(i).setInstanced(a),
        )
      : new rm(e, t, n, r).setUsage(i);
}
var am = (e, t = null, n = 0, r = 0) => im(e, t, n, r),
  om = (e, t = null, n = 0, r = 0) => im(e, t, n, r, pt),
  sm = (e, t = null, n = 0, r = 0) => im(e, t, n, r, ft, !0),
  cm = (e, t = null, n = 0, r = 0) => im(e, t, n, r, pt, !0);
bl(`toAttribute`, (e) => am(e.value, e.bufferType));
