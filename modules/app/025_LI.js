// bytes 953761-975747 of https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js
function LI(e) {
  this.enabled !== !1 &&
    (this._pointers.length === 0 &&
      (this.domElement.setPointerCapture(e.pointerId),
      this.domElement.ownerDocument.addEventListener(`pointermove`, this._onPointerMove),
      this.domElement.ownerDocument.addEventListener(`pointerup`, this._onPointerUp)),
    !this._isTrackingPointer(e) &&
      (this._addPointer(e),
      e.pointerType === `touch` ? this._onTouchStart(e) : this._onMouseDown(e),
      this._cursorStyle === `grab` && (this.domElement.style.cursor = `grabbing`)));
}
function RI(e) {
  this.enabled !== !1 && (e.pointerType === `touch` ? this._onTouchMove(e) : this._onMouseMove(e));
}
function zI(e) {
  switch ((this._removePointer(e), this._pointers.length)) {
    case 0:
      (this.domElement.releasePointerCapture(e.pointerId),
        this.domElement.ownerDocument.removeEventListener(`pointermove`, this._onPointerMove),
        this.domElement.ownerDocument.removeEventListener(`pointerup`, this._onPointerUp),
        this.dispatchEvent(OI),
        (this.state = PI.NONE),
        this._cursorStyle === `grab` && (this.domElement.style.cursor = `grab`));
      break;
    case 1:
      let t = this._pointers[0],
        n = this._pointerPositions[t];
      this._onTouchStart({ pointerId: t, pageX: n.x, pageY: n.y });
  }
}
function BI(e) {
  let t;
  switch (e.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1;
  }
  switch (t) {
    case r.DOLLY:
      if (this.enableZoom === !1) return;
      (this._handleMouseDownDolly(e), (this.state = PI.DOLLY));
      break;
    case r.ROTATE:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(e), (this.state = PI.PAN));
      } else {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(e), (this.state = PI.ROTATE));
      }
      break;
    case r.PAN:
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(e), (this.state = PI.ROTATE));
      } else {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(e), (this.state = PI.PAN));
      }
      break;
    default:
      this.state = PI.NONE;
  }
  this.state !== PI.NONE && this.dispatchEvent(DI);
}
function VI(e) {
  switch (this.state) {
    case PI.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(e);
      break;
    case PI.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(e);
      break;
    case PI.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(e);
  }
}
function HI(e) {
  this.enabled !== !1 &&
    this.enableZoom !== !1 &&
    this.state === PI.NONE &&
    (e.preventDefault(),
    this.dispatchEvent(DI),
    this._handleMouseWheel(this._customWheelEvent(e)),
    this.dispatchEvent(OI));
}
function UI(e) {
  this.enabled !== !1 && this._handleKeyDown(e);
}
function WI(e) {
  switch ((this._trackPointer(e), this._pointers.length)) {
    case 1:
      switch (this.touches.ONE) {
        case i.ROTATE:
          if (this.enableRotate === !1) return;
          (this._handleTouchStartRotate(e), (this.state = PI.TOUCH_ROTATE));
          break;
        case i.PAN:
          if (this.enablePan === !1) return;
          (this._handleTouchStartPan(e), (this.state = PI.TOUCH_PAN));
          break;
        default:
          this.state = PI.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case i.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          (this._handleTouchStartDollyPan(e), (this.state = PI.TOUCH_DOLLY_PAN));
          break;
        case i.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          (this._handleTouchStartDollyRotate(e), (this.state = PI.TOUCH_DOLLY_ROTATE));
          break;
        default:
          this.state = PI.NONE;
      }
      break;
    default:
      this.state = PI.NONE;
  }
  this.state !== PI.NONE && this.dispatchEvent(DI);
}
function GI(e) {
  switch ((this._trackPointer(e), this.state)) {
    case PI.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      (this._handleTouchMoveRotate(e), this.update());
      break;
    case PI.TOUCH_PAN:
      if (this.enablePan === !1) return;
      (this._handleTouchMovePan(e), this.update());
      break;
    case PI.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      (this._handleTouchMoveDollyPan(e), this.update());
      break;
    case PI.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      (this._handleTouchMoveDollyRotate(e), this.update());
      break;
    default:
      this.state = PI.NONE;
  }
}
function KI(e) {
  this.enabled !== !1 && e.preventDefault();
}
function qI(e) {
  e.key === `Control` &&
    ((this._controlActive = !0),
    this.domElement
      .getRootNode()
      .addEventListener(`keyup`, this._interceptControlUp, { passive: !0, capture: !0 }));
}
function JI(e) {
  e.key === `Control` &&
    ((this._controlActive = !1),
    this.domElement
      .getRootNode()
      .removeEventListener(`keyup`, this._interceptControlUp, { passive: !0, capture: !0 }));
}
(B.BRDF_GGX, B.BRDF_Lambert, B.BRDF_Sheen, B.BasicPointShadowFilter, B.BasicShadowFilter);
var YI = B.Break;
(B.Const, B.Continue, B.DFGLUT, B.D_GGX, B.D_GGX_Anisotropic);
var XI = B.Discard;
(B.EPSILON, B.EnvironmentBRDF, B.F_Schlick);
var ZI = B.Fn;
(B.HALF_PI, B.INFINITY);
var H = B.If;
(B.LTC_Evaluate, B.LTC_Evaluate_Volume, B.LTC_Uv);
var QI = B.Loop;
(B.NodeAccess,
  B.NodeShaderStage,
  B.NodeType,
  B.NodeUpdateType,
  B.OnAfterObjectUpdate,
  B.OnAfterRenderPipeline,
  B.OnBeforeFrameUpdate,
  B.OnBeforeMaterialUpdate,
  B.OnBeforeObjectUpdate,
  B.OnBeforeRenderPipeline,
  B.OnFrameUpdate,
  B.OnMaterialUpdate,
  B.OnObjectUpdate,
  B.PCFShadowFilter,
  B.PI,
  B.PI2,
  B.PointShadowFilter);
var $I = B.Return;
(B.Schlick_to_F0,
  B.ShaderNode,
  B.Stack,
  B.Switch,
  B.TBNViewMatrix,
  B.TWO_PI,
  B.VSMShadowFilter,
  B.V_GGX_SmithCorrelated,
  B.V_GGX_SmithCorrelated_Anisotropic,
  B.Var,
  B.VarIntent);
var eL = B.abs;
(B.acesFilmicToneMapping, B.acos, B.acosh, B.add, B.addMethodChaining, B.addNodeElement, B.agxToneMapping);
var tL = B.all;
(B.alphaT, B.ambientOcclusion, B.and, B.anisotropy, B.anisotropyB, B.anisotropyT, B.any, B.array);
var nL = B.asin;
(B.asinh, B.assign);
var rL = B.atan;
B.atanh;
var iL = B.atomicAdd;
(B.atomicAnd, B.atomicFunc);
var aL = B.atomicLoad;
B.atomicMax;
var oL = B.atomicMin;
B.atomicOr;
var sL = B.atomicStore;
(B.atomicSub, B.atomicXor, B.attenuationColor, B.attenuationDistance);
var cL = B.attribute;
(B.attributeArray,
  B.backgroundBlurriness,
  B.backgroundIntensity,
  B.backgroundRotation,
  B.batch,
  B.batchColor,
  B.batchIndirectIndex,
  B.bentNormalView,
  B.billboarding,
  B.bitAnd,
  B.bitNot,
  B.bitOr,
  B.bitXor,
  B.bitangentGeometry,
  B.bitangentLocal,
  B.bitangentView,
  B.bitangentViewFrame,
  B.bitangentWorld,
  B.bitcast,
  B.blendBurn,
  B.blendColor,
  B.blendDodge,
  B.blendOverlay,
  B.blendScreen,
  B.bool);
var lL = B.buffer;
(B.bufferAttribute,
  B.builtin,
  B.builtinAOContext,
  B.builtinGIContext,
  B.builtinShadowContext,
  B.bumpMap,
  B.bvec2,
  B.bvec3,
  B.bvec4,
  B.bypass,
  B.cache,
  B.call);
var uL = B.cameraFar;
B.cameraIndex;
var dL = B.cameraNear;
B.cameraNormalMatrix;
var fL = B.cameraPosition,
  pL = B.cameraProjectionMatrix,
  mL = B.cameraProjectionMatrixInverse,
  hL = B.cameraViewMatrix;
B.cameraViewport;
var gL = B.cameraWorldMatrix;
(B.cbrt, B.cdl, B.ceil, B.checker, B.cineonToneMapping);
var _L = B.clamp;
(B.clearcoat,
  B.clearcoatNormalView,
  B.clearcoatRoughness,
  B.clipSpace,
  B.clipping,
  B.clippingAlpha,
  B.code,
  B.color,
  B.colorSpaceToWorking,
  B.colorToDirection,
  B.compute,
  B.computeKernel,
  B.computeSkinning,
  B.context,
  B.convert,
  B.convertColorSpace,
  B.convertToTexture);
var vL = B.cos;
(B.cosh, B.countLeadingZeros, B.countOneBits, B.countTrailingZeros);
var yL = B.cross;
(B.cubeTexture, B.cubeTextureBase);
var bL = B.dFdx,
  xL = B.dFdy;
(B.dashSize,
  B.debug,
  B.decrement,
  B.decrementBefore,
  B.defaultBuildStages,
  B.defaultShaderStages,
  B.defined,
  B.degrees,
  B.deltaTime,
  B.densityFogFactor,
  B.depth,
  B.depthPass,
  B.determinant,
  B.difference,
  B.diffuseColor,
  B.diffuseContribution,
  B.directPointLight,
  B.directionToColor,
  B.directionToFaceDirection,
  B.dispersion);
var SL = B.distance;
B.div;
var CL = B.dot;
(B.dot4I8Packed,
  B.dot4U8Packed,
  B.drawIndex,
  B.dynamicBufferAttribute,
  B.element,
  B.emissive,
  B.equal,
  B.equirectDirection,
  B.equirectUV);
var wL = B.exp,
  TL = B.exp2;
(B.exponentialHeightFogFactor, B.expression, B.faceDirection, B.faceForward, B.faceforward);
var U = B.float;
(B.floatBitsToInt, B.floatBitsToUint);
var EL = B.floor;
B.fog;
var DL = B.fract;
(B.frameGroup, B.frameId);
var OL = B.frontFacing,
  kL = B.fwidth;
(B.gain,
  B.gapSize,
  B.getConstNodeType,
  B.getCurrentStack,
  B.getDistanceAttenuation,
  B.getGeometryRoughness,
  B.getNormalFromDepth,
  B.getParallaxCorrectNormal,
  B.getRoughness,
  B.getScreenPosition,
  B.getScreenPositionFromClip,
  B.getShIrradianceAt,
  B.getTextureIndex);
var AL = B.getViewPosition,
  jL = B.globalId;
(B.glsl, B.glslFn, B.grayscale, B.greaterThan, B.greaterThanEqual, B.hardwareClipping);
var ML = B.hash;
(B.highpModelNormalViewMatrix,
  B.highpModelViewMatrix,
  B.hue,
  B.increment,
  B.incrementBefore,
  B.inspect,
  B.instance,
  B.instanceColor);
var NL = B.instanceIndex,
  PL = B.instancedArray,
  FL = B.instancedBufferAttribute;
(B.instancedDynamicBufferAttribute, B.instancedMesh);
var IL = B.int;
(B.intBitsToFloat, B.interleavedGradientNoise, B.inverse);
var LL = B.inverseSqrt;
(B.inversesqrt,
  B.invocationLocalIndex,
  B.invocationSubgroupIndex,
  B.ior,
  B.iridescence,
  B.iridescenceIOR,
  B.iridescenceThickness,
  B.isolate);
var RL = B.ivec2;
(B.ivec3, B.ivec4, B.js, B.label);
var zL = B.length;
(B.lengthSq,
  B.lessThan,
  B.lessThanEqual,
  B.lightPosition,
  B.lightProjectionUV,
  B.lightShadowMatrix,
  B.lightTargetDirection,
  B.lightTargetPosition,
  B.lightViewPosition,
  B.lightingContext,
  B.lights,
  B.linearDepth,
  B.linearToneMapping);
var BL = B.localId;
B.log;
var VL = B.log2;
(B.logarithmicDepthToViewZ,
  B.luminance,
  B.mat2,
  B.mat3,
  B.mat4,
  B.matcapUV,
  B.materialAO,
  B.materialAlphaTest,
  B.materialAnisotropy,
  B.materialAnisotropyVector,
  B.materialAttenuationColor,
  B.materialAttenuationDistance,
  B.materialClearcoat,
  B.materialClearcoatNormal,
  B.materialClearcoatRoughness,
  B.materialColor,
  B.materialDispersion,
  B.materialEmissive,
  B.materialEnvIntensity,
  B.materialEnvRotation,
  B.materialIOR,
  B.materialIridescence,
  B.materialIridescenceIOR,
  B.materialIridescenceThickness,
  B.materialLightMap,
  B.materialLineDashOffset,
  B.materialLineDashSize,
  B.materialLineGapSize,
  B.materialLineScale,
  B.materialLineWidth,
  B.materialMetalness,
  B.materialNormal,
  B.materialOpacity,
  B.materialPointSize,
  B.materialReference,
  B.materialReflectivity,
  B.materialRefractionRatio,
  B.materialRetroreflectivity,
  B.materialRotation,
  B.materialRoughness,
  B.materialSheen,
  B.materialSheenRoughness,
  B.materialShininess,
  B.materialSpecular,
  B.materialSpecularColor,
  B.materialSpecularIntensity,
  B.materialSpecularStrength,
  B.materialThickness,
  B.materialTransmission);
var W = B.max;
(B.maxMipLevel, B.mediumpModelViewMatrix, B.metalness);
var HL = B.min,
  G = B.mix;
B.mixElement;
var UL = B.mod;
(B.modelDirection,
  B.modelNormalMatrix,
  B.modelPosition,
  B.modelRadius,
  B.modelScale,
  B.modelViewMatrix,
  B.modelViewPosition,
  B.modelViewProjection);
var WL = B.modelWorldMatrix;
(B.modelWorldMatrixInverse,
  B.morphReference,
  B.mrt,
  B.mul,
  B.mx_aastep,
  B.mx_add,
  B.mx_atan2,
  B.mx_cell_noise_float,
  B.mx_cell_noise_vec3,
  B.mx_contrast,
  B.mx_divide,
  B.mx_fractal_noise_float);
var GL = B.mx_fractal_noise_float_2d;
(B.mx_fractal_noise_vec2,
  B.mx_fractal_noise_vec3,
  B.mx_fractal_noise_vec4,
  B.mx_frame,
  B.mx_heighttonormal,
  B.mx_hsvtorgb,
  B.mx_ifequal,
  B.mx_ifgreater,
  B.mx_ifgreatereq,
  B.mx_invert,
  B.mx_modulo,
  B.mx_multiply,
  B.mx_noise_float,
  B.mx_noise_vec3,
  B.mx_noise_vec4,
  B.mx_place2d,
  B.mx_power,
  B.mx_ramp4,
  B.mx_ramplr,
  B.mx_ramptb,
  B.mx_rgbtohsv,
  B.mx_rotate2d,
  B.mx_rotate3d,
  B.mx_safepower,
  B.mx_separate,
  B.mx_smoothstep,
  B.mx_splitlr,
  B.mx_splittb,
  B.mx_srgb_texture_to_lin_rec709,
  B.mx_subtract,
  B.mx_timer,
  B.mx_transform_uv,
  B.mx_unifiednoise2d,
  B.mx_unifiednoise3d,
  B.mx_worley_noise_float,
  B.mx_worley_noise_float_2d,
  B.mx_worley_noise_float_3d,
  B.mx_worley_noise_vec2,
  B.mx_worley_noise_vec3,
  B.mx_worley_noise_vec3_style,
  B.negate,
  B.negateOnBackSide,
  B.neutralToneMapping,
  B.nodeArray,
  B.nodeImmutable);
var KL = B.nodeObject;
(B.nodeObjectIntent, B.nodeObjects, B.nodeProxy, B.nodeProxyConstructor, B.nodeProxyIntent, B.normalFlat);
var qL = B.normalGeometry,
  JL = B.normalLocal;
(B.normalMap, B.normalView, B.normalViewGeometry);
var YL = B.normalWorld;
B.normalWorldGeometry;
var XL = B.normalize;
(B.not,
  B.notEqual,
  B.numWorkgroups,
  B.objectDirection,
  B.objectGroup,
  B.objectPosition,
  B.objectRadius,
  B.objectScale,
  B.objectViewPosition,
  B.objectWorldMatrix,
  B.oneMinus,
  B.or,
  B.orthographicDepthToViewZ,
  B.oscSawtooth,
  B.oscSine,
  B.oscSquare,
  B.oscTriangle,
  B.output,
  B.outputStruct,
  B.overloadingFn,
  B.overrideNode,
  B.overrideNodes,
  B.pack4xI8,
  B.pack4xI8Clamp,
  B.pack4xU8,
  B.pack4xU8Clamp,
  B.packHalf2x16,
  B.packNormalToRGB,
  B.packSnorm2x16,
  B.packSnorm4x8,
  B.packUnorm2x16,
  B.packUnorm4x8,
  B.parabola,
  B.parallaxDirection,
  B.parallaxUV,
  B.parameter,
  B.pass,
  B.passTexture,
  B.pcurve);
var ZL = B.perspectiveDepthToViewZ;
(B.pmremTexture, B.pointShadow, B.pointUV, B.pointWidth);
var QL = B.positionGeometry,
  $L = B.positionLocal;
B.positionPrevious;
var eR = B.positionView;
B.positionViewDirection;
var tR = B.positionWorld;
(B.positionWorldDirection, B.posterize);
var nR = B.pow;
(B.pow2,
  B.pow3,
  B.pow4,
  B.premultiplyAlpha,
  B.property,
  B.quadBroadcast,
  B.quadSwapDiagonal,
  B.quadSwapX,
  B.quadSwapY,
  B.radians,
  B.rand,
  B.range,
  B.rangeFogFactor,
  B.reciprocal,
  B.reference,
  B.referenceBuffer);
var rR = B.reflect;
(B.reflectVector, B.reflectView, B.reflector);
var iR = B.refract;
(B.refractVector, B.refractView, B.reinhardToneMapping, B.remap, B.remapClamp, B.renderGroup);
var aR = B.renderOutput;
(B.rendererReference, B.replaceDefaultUV, B.retroreflectivity, B.rotate, B.rotateUV, B.roughness);
var oR = B.round;
(B.rtt, B.sRGBTransferEOTF, B.sRGBTransferOETF, B.sample, B.sampler, B.samplerComparison);
var sR = B.saturate;
B.saturation;
var cR = B.screenCoordinate;
B.screenDPR;
var lR = B.screenSize,
  uR = B.screenUV,
  K = B.select;
(B.setCurrentStack,
  B.setName,
  B.shaderStages,
  B.shadow,
  B.shadowPositionWorld,
  B.shapeCircle,
  B.sharedUniformGroup,
  B.sheen,
  B.sheenRoughness,
  B.shiftLeft,
  B.shiftRight,
  B.shininess);
var dR = B.sign,
  fR = B.sin;
(B.sinc, B.sinh, B.skinning);
var q = B.smoothstep;
(B.smoothstepElement,
  B.specularColor,
  B.specularColorBlended,
  B.specularF90,
  B.spherizeUV,
  B.split,
  B.spritesheetUV);
var pR = B.sqrt;
B.stack;
var mR = B.step;
B.stepElement;
var hR = B.storage;
(B.storageBarrier, B.storageElement);
var gR = B.storageTexture;
(B.storageTexture3D,
  B.struct,
  B.sub,
  B.subBuild,
  B.subgroupAdd,
  B.subgroupAll,
  B.subgroupAnd,
  B.subgroupAny,
  B.subgroupBallot,
  B.subgroupBroadcast,
  B.subgroupBroadcastFirst,
  B.subgroupElect,
  B.subgroupExclusiveAdd,
  B.subgroupExclusiveMul,
  B.subgroupInclusiveAdd,
  B.subgroupInclusiveMul,
  B.subgroupIndex,
  B.subgroupMax,
  B.subgroupMin,
  B.subgroupMul,
  B.subgroupOr,
  B.subgroupShuffle,
  B.subgroupShuffleDown,
  B.subgroupShuffleUp,
  B.subgroupShuffleXor,
  B.subgroupSize,
  B.subgroupXor,
  B.tan,
  B.tangentGeometry,
  B.tangentLocal,
  B.tangentView,
  B.tangentViewFrame);
var _R = B.tangentWorld,
  vR = B.tanh,
  yR = B.texture,
  bR = B.texture3D;
(B.texture3DLevel,
  B.texture3DLoad,
  B.textureBarrier,
  B.textureBicubic,
  B.textureBicubicLevel,
  B.textureLevel,
  B.textureLoad,
  B.textureSize);
var xR = B.textureStore;
(B.thickness,
  B.time,
  B.toneMapping,
  B.toneMappingExposure,
  B.toonOutlinePass,
  B.transformDirection,
  B.transformNormal,
  B.transformNormalByInverseViewMatrix,
  B.transformNormalByViewMatrix,
  B.transformNormalToView,
  B.transformedClearcoatNormalView,
  B.transformedNormalView,
  B.transformedNormalWorld,
  B.transmission,
  B.transpose,
  B.triNoise3D,
  B.triplanarTexture,
  B.triplanarTextures,
  B.trunc);
var J = B.uint;
B.uintBitsToFloat;
var Y = B.uniform,
  SR = B.uniformArray;
(B.uniformCubeTexture,
  B.uniformFlow,
  B.uniformGroup,
  B.uniformTexture,
  B.unpack4xI8,
  B.unpack4xU8,
  B.unpackHalf2x16,
  B.unpackNormal,
  B.unpackRGBToNormal,
  B.unpackSnorm2x16,
  B.unpackSnorm4x8,
  B.unpackUnorm2x16);
var CR = B.unpackUnorm4x8;
(B.unpremultiplyAlpha, B.userData);
var wR = B.uv,
  TR = B.uvec2;
B.uvec3;
var ER = B.uvec4,
  DR = B.varying;
B.varyingProperty;
var X = B.vec2,
  Z = B.vec3,
  Q = B.vec4;
(B.vectorComponents, B.velocity, B.vertexColor);
var OR = B.vertexIndex,
  kR = B.vertexStage;
(B.vibrance,
  B.viewZToLogarithmicDepth,
  B.viewZToOrthographicDepth,
  B.viewZToPerspectiveDepth,
  B.viewZToReversedOrthographicDepth,
  B.viewZToReversedPerspectiveDepth,
  B.viewport,
  B.viewportCoordinate,
  B.viewportDepthTexture,
  B.viewportLinearDepth,
  B.viewportMipTexture,
  B.viewportOpaqueMipTexture,
  B.viewportSafeUV,
  B.viewportSharedTexture,
  B.viewportSize,
  B.viewportTexture,
  B.viewportUV,
  B.vogelDiskSample,
  B.wgsl,
  B.wgslFn);
var AR = B.workgroupArray,
  jR = B.workgroupBarrier,
  MR = B.workgroupId;
(B.workingToColorSpace, B.xor);
var NR = {
    L: 64,
    seaLevel: 0,
    baseBottom: -11,
    terrainSegments: 512,
    terraSmoothPasses: 2,
    terraMaskBlur: { grass: 0.3, rock: 0.08 },
    boulderMaxArea: 60,
  },
  PR = { N: 256, dMax: 12 },
  FR = { N: 256, sponge: 14 },
  IR = { N: 512 },
  LR = { N: 512, flowN: 256, localN: 256, localCell: 0.025 },
  RR = { M: 128, frames: 64, loop: 8, patch: 9 },
  zR = { pixelRatio: 1.5, maxMP: { mobile: 1, desktop: 3 } },
  $ = {
    period: 10,
    direction: -12,
    oceanCf: 0.019,
    oceanBreakThresh: 0.155,
    waveHeight: 0.39,
    timeScale: 1.11,
    simWorld: 12.8,
    simHz: 140,
    maxSubsteps: 4,
    simDrag: 0.25,
    simNu: 0.025,
    vorticity: 4.6,
    wakeSwirl: 0.85,
    wallFriction: 0.38,
    rippleDepth: 0.55,
    injectGain: 0.6,
    gEff: 9.81,
    foamPattern: `porous_surf`,
    localFoam: !0,
    foamTau: 5.9,
    foamBreak: 3.6,
    foamImpact: 1,
    foamRock: 0.94,
    foamStir: 0.12,
    flowPeriod: 8.5,
    sprayWave: 0.12,
    sprayCharacter: 0.05,
    mistOpacity: 0.05,
    sprayRock: 0.9,
    splashCrown: 1,
    foamScale: 5.4,
    foamMesoScale: 1.3,
    foamMacroWeight: 0.37,
    foamBubbles: 0.76,
    stochastic: !0,
    dryTau: 10.5,
    sandFoamTau: 2.4,
    sedAmount: 1,
    sedSettle: 10,
    sedDensity: 0.75,
    sedColor: `#7d6f54`,
    whiteAmount: 1,
    whiteTau: 0.65,
    whiteDensity: 3.6,
    whiteDepth: 0.15,
    whiteColor: `#c8ebe6`,
    foamColor: `#ffffff`,
    foamOpacity: 0.9,
    foamOldOpacity: 0.43,
    foamRoll: 1.08,
    foamNormal: 0.7,
    foamSpecular: 1.6,
    foamSparkle: 1.73,
    contactFoam: 1.88,
    meniscus: 1.55,
    charRipples: 0.82,
    wakeK: 1,
    pruaK: 0.5,
    dropSize: 0.2,
    dropColor: `#ffffff`,
    sprayVelocity: 0.34,
    terrainFarStart: 22,
    terrainFarEnd: 40,
    terrainMeshError: 0.01,
    terrainMeshMaskError: 0.05,
    terrainMeshShapeError: 0.2,
    terrainMeshNormalError: 0.1,
    polyhavenRes: `1k`,
    sandPoly: ``,
    grassPoly: ``,
    rockPoly: ``,
    hdriPoly: ``,
    hdriRes: `1k`,
    tileBreak: !0,
    sandSet: `aerial_beach_01`,
    sandRes: `1k`,
    grassSet: `aerial_grass_rock`,
    grassRes: `1k`,
    rockSet: `seaside_rock`,
    rockRes: `1k`,
    normalRes: `1k`,
    lumaAlbedo: !0,
    terraRes: `1k`,
    sandTile: 8,
    grassTile: 8.55,
    rockTile: 3.7,
    sandNormal: 0.6,
    grassNormal: 1.8,
    rockNormal: 2.05,
    wetSandSet: `damp_beach_sand_02`,
    wetSand: 1,
    wetSandTile: 4,
    wetSandNormal: 0.65,
    wetSandMatch: 1,
    boulderSet: `rock_01`,
    boulderRock: 1,
    boulderTile: 2.7,
    boulderNormal: 2.15,
    boulderMatch: 0.42,
    macroVariation: 2.24,
    wetSmooth: 0.82,
    swashFlatStart: -2,
    swashFlatFull: -0.45,
    swashRoughStart: 0.05,
    swashRoughFull: 0.1,
    glint: 1.5,
    glintDensity: 0.35,
    puddles: 1.48,
    pebbles: 0.39,
    pebbleTile: 0.96,
    pebbleBandLow: 0.01,
    pebbleBandHigh: 1.35,
    sandMicro: 0.95,
    sedThin: 0.07,
    sedOutcrop: 0,
    rockTopClear: 0.41,
    rockLedgeSand: 0.93,
    rockTideBand: 0.15,
    rockTideDark: 0.21,
    curvWet: 1.9,
    curvCrest: 0.98,
    blendSoft: 0.1,
    grassFringe: 1.09,
    grassSparse: 1,
    trail: !0,
    trailTau: 24,
    trailWetTau: 0.25,
    printThin: 0.3,
    grass: !0,
    grassDensity: 0.6,
    grassNear: 9,
    grassKeep: 0.35,
    grassFadeBand: 0.2,
    grassCanopy: 1.1,
    grassFlow: 0.91,
    wrack: !0,
    sectionDarkFloor: 0.09,
    sectionDarkRate: 0.33,
    sectionSandMin: 0.1,
    sectionStrata: 1,
    plinthColor: `#411f17`,
    grassHeight: 1.54,
    grassWind: 1.96,
    grassWaveCoherence: 0,
    grassGustSheen: 0.69,
    grassGroundGust: 1,
    grassMinPixels: 0.85,
    grassFarFade: 18,
    grassTuftFrom: 14,
    grassTuftSpread: 0.6,
    grassThinContrast: 1,
    grassFarEnd: 0,
    grassEdgeShort: 0.55,
    grassTuftGap: 0.57,
    grassTuftSize: 0.86,
    grassTuftBoost: 1,
    grassSoilSand: 0.34,
    grassTuftColor: 0.36,
    grassTuftWind: 0.55,
    grassSpikes: 0.025,
    grassTrail: 1,
    grassDuckGap: 0.2,
    grassDuckPush: 1.6,
    grassArch: 0.35,
    grassPalette: 0.78,
    grassPaletteChroma: 1.3,
    fishCount: 297,
    fishSize: 0.8,
    fishSpeed: 1,
    fishFear: 1,
    fishRipples: 1,
    fishShadow: 0.7,
    aa: `TAA`,
    taaHistory: 0.9,
    taaClip: 1.25,
    taaSharpen: 0.25,
    taaSparkle: 1.6,
    taaWater: 0.25,
    taaWaterMotion: !0,
    taaFish: 0.7,
    taaDrops: 1,
    hdrDither: !0,
    dofAperture: 0.065,
    dofMaxBlur: 25,
    dofAntiFlicker: 1,
    dofAutoFocus: !0,
    dofFocus: 16.5,
    dofFocusOffset: 0,
    dofFocusRange: 1.45,
    dofNearRamp: !0,
    dofNearFrom: 1.5,
    dofNearFull: 3,
    apertureBlades: 6,
    apertureRotation: 11,
    apertureRoundness: 0.06,
    bloomStrength: 0.4,
    bloomScatter: 0.51,
    bloomThreshold: 1.45,
    lut: `MagicHour`,
    lutStrength: 0.4,
    bloomGlints: 1.35,
    bloomGlintThreshold: 3.45,
    bloomGlintSize: 1.7,
    bloomGlintStar: 0.79,
    bloomKnee: 0.42,
    bloomClamp: 256,
    bloomTint: `#ffffff`,
    bloomSaturation: 1,
    bloomGlintHalo: 0.95,
    bloomGlintSoftness: 1,
    bloomGlintClamp: 1024,
    bloomGlintTint: `#ffffff`,
    bloomGlintSaturation: 1.19,
    bloomGlintArms: 4,
    bloomGlintAngle: 23,
    bloomGlintLength: 0.95,
    bloomMethod: `fft`,
    bloomFFTSize: 256,
    bloomFFTReach: 0.5,
    bloomStar: 0.8,
    bloomStarLength: 0.73,
    bloomStarWidth: 1.2,
    bloomStarChroma: 0.56,
    flareStrength: 0.08,
    flareThreshold: 3.5,
    flareGhosts: 5,
    flareGhostSize: 0.16,
    flareChroma: 0.39,
    flareHalo: 1.51,
    flareHaloRadius: 0.47,
    bloomFFTAntiFlicker: 0.08,
    temperature: 0.46,
    tint: 0.05,
    saturation: 1,
    contrast: 1.02,
    vignette: 1.03,
    grain: 0.012,
    outputDither: !0,
    autoExposure: !0,
    aeKey: 0.3,
    aeStrength: 0.5,
    aeMin: -2,
    aeMax: 2,
    aeSpeed: 1.5,
    contactShadows: 1,
    contactLength: 0.4,
    contactThickness: 0.1,
    aoStrength: 1,
    aoRadius: 0.6,
    heatHaze: 0,
    fogDensity: 0,
    fogHeight: 30,
    fogSunGlow: 0.22,
    fogLowSun: 0.3,
    toneMapping: `AgX`,
    godRays: 0.54,
    godRaysContrast: 4.1,
    godRaysSmooth: 0.5,
    godRaysSoft: 0.8,
    windSpeed: 2.5,
    windDirection: 65,
    windGustiness: 0.68,
    windDrift: 0.03,
    windRipples: 0.9,
    insects: !0,
    midgeCount: 640,
    flyCount: 48,
    insectSize: 1,
    swarmSize: 1,
    insectSpeed: 1,
    insectMinPixels: 1.5,
    insectBacklight: 1.5,
    insectFear: 1,
    duckSwarm: !0,
    taaInsects: 0.6,
    absorption: [0.27, 0.14, 0.33],
    scatter: `#2d584f`,
    refraction: 0.035,
    sideBlur: 0.93,
    sideClarity: 0.48,
    depthBlur: 0.068,
    depthBlurStart: 1,
    ssr: !0,
    ssrDistance: 16,
    ssrSteps: 20,
    reflectionStrength: 1.1,
    ssrMinFresnel: 0.02,
    crestGlow: 0.4,
    boreBoil: 0.8,
    causticStrength: 1.15,
    causticDepthFade: 20,
    causticDispersion: 1.54,
    causticDepthBlur: 1.3,
    detailStrength: 1.2,
    fresnelF0: 0.02,
    roughness: 0.045,
    glitter: 1.35,
    sunElevation: 6.15234375,
    sunAzimuth: 98,
    cloudStrength: 0.21,
    cloudCoverage: 0.24,
    cloudSoftness: 0.12,
    cloudScale: 22,
    sunIntensity: 2.45,
    ambient: 1.08,
    exposure: 0.97,
    shadowSoftness: 0.55,
    skyBackground: !0,
    bgTop: `#ac9289`,
    bgBottom: `#553b3a`,
    bgVignette: 0.72,
    duckScale: 1,
    speed: 0.78,
    swimSpeed: 1.13,
    swimStride: 0.4,
    duckFloat: 0.37,
    duckTilt: 1,
    runBoost: 384,
    duckAccel: 0,
    duckWingShare: 10,
    duckWingMax: 3,
    duckWingSlope: 14,
    swimSprint: 1.6,
    duckDrift: 0.5,
    duckFlyHeight: 1.55,
    duckFlyDistance: 4,
    duckFlyGravity: 0.35,
    duckWingBalance: 0.45,
    duckWingTilt: 0.18,
    duckGlideHeight: 0.6,
    duckMaxSlope: 35,
    duckStepUp: 1.5,
    duckFootIK: !0,
    duckStartle: 2,
    duckLook: 1,
    duckLookRange: 3.5,
    goggles: `auto`,
    gogglesLevel: -0.15,
    gogglesFrame: `#281932`,
    gogglesLens: `#aa4779`,
    gogglesRough: 0.44,
    gogglesStrap: 0.66,
    gogglesSky: 0.73,
    gogglesRim: 0.4,
    gogglesMirror: 0.16,
    gogglesLensBlur: 2,
    gogglesGlint: 1.61,
    gogglesLensRough: 0.2,
    swimCap: !0,
    capColor: `#ffb300`,
    capRough: 0.24,
    audio: !0,
    audioVolume: 0.8,
    quackJoke: 0.25,
    duckSounds: 1,
    sea: !0,
    seaVolume: 0.3,
    seaSound: `sea_small_waves_2`,
    music: !0,
    musicVolume: 0.35,
    sound: !0,
    volume: 1,
    crabCount: 14,
    crabFear: 2.2,
    crabSpeed: 1,
    gulls: 4,
    gullHeight: 11,
    clouds: !0,
    cloudsCount: 5,
    cloudsHeight: 24,
    cloudsSize: 5,
    cloudsSpeed: 0.5,
    cloudsFade: 6,
    cloudsLook: `auto`,
    cloudsDensity: 0.36,
    duckShake: !0,
    sandBlow: 1.04,
    duckPrintDepth: 0.004,
    duckBrightness: 1.19,
    duckSaturation: 1,
    duckNormal: 3,
    duckNormalFlipY: !1,
    duckSpecular: 1.62,
    duckWrap: 0.25,
    duckSheen: 0.73,
    duckHeadIridescence: 1.32,
    duckWingIridescence: 1,
    duckAmbient: 0.7,
    duckShadowBlend: 0.085,
    followCharacter: !0,
    cameraMinDistance: 3,
    quality: `high`,
    view: `final`,
  },
  BR = {
    final: 0,
    height: 1,
    foam: 2,
    sim: 3,
    depth: 5,
    breaking: 7,
    normals: 8,
    reflections: 9,
    refraction: 10,
    velocity: 11,
    vorticity: 12,
    currents: 13,
    flowUV: 14,
    caustics: 15,
    sideBlur: 16,
    bloom: 17,
    contact: 18,
    grassLevels: 19,
    grassTufts: 29,
    roughness: 20,
    sediment: 21,
    swash: 22,
    whitewater: 23,
    wake: 25,
    boreBoil: 26,
    foamAge: 27,
    refractionShift: 28,
  };
