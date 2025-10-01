import { BitmapLayer } from '@deck.gl/layers';
import { TileLayer } from '@deck.gl/geo-layers';
import {GeoJsonLayer} from '@deck.gl/layers';


export function renderLayers(props) {

    const {data} = props;

    const geoJsonlayer = new GeoJsonLayer({
        id: 'GeoJsonLayer',
        data: data,
        getFillColor: [255, 0, 0, 200],
        getLineColor: [255, 255, 255, 255],
    });



    //OSMタイルを読み込みベースマップとして表示
    const tileLayer = new TileLayer({
        data: "https://c.tile.openstreetmap.org/{z}/{x}/{y}.png",

        minZoom: 0,
        maxZoom: 19,
        tileSize: 256,

        renderSubLayers: (props) => {
            const {
                bbox: { west, south, east, north }
            } = props.tile;

            return new BitmapLayer(props, {
                data: null,
                image: props.data,
                bounds: [west, south, east, north]
            });
        }
    });

    return [tileLayer, geoJsonlayer];
}