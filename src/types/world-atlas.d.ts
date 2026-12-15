declare module 'world-atlas/countries-110m.json' {
  const countriesAtlas: {
    type: 'Topology';
    objects: {
      countries: unknown;
      land: unknown;
    };
    arcs: number[][][];
    transform?: {
      scale: [number, number];
      translate: [number, number];
    };
  };
  export default countriesAtlas;
}
