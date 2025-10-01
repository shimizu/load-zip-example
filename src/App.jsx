import { useState,useEffect } from 'react'
import DeckGL from '@deck.gl/react';

import { load, fetchFile, parse } from "@loaders.gl/core";
import { ZipLoader } from "@loaders.gl/zip";
import { _GeoJSONLoader as GeoJSONLoader } from "@loaders.gl/json";

import { renderLayers } from './Layers'

import "./index.css";

// 初期ビューポートの設定
const INITIAL_VIEW_STATE = {
  latitude: 35.73202612464274,
  longitude: 137.53268402693763,
  bearing: 0,
  pitch: 0,
  zoom: 4
};

//zipをロードしてjsonにパースする関数
async function  zipLoader(url, parser, setLoadReceived){

    //zipファイルをフェッチ
    const r = await fetchFile(url);

    //bodyをZipLoaderを使ってロード
    const zip = await load(r.body, ZipLoader);

    //zip内のファイル名でデータを取得(zip内に複数のファイルを含めて圧縮した場合、ファイル名で個別に取り出せる)
    const worldData = zip["wold.geojson"] 

    //ファイルデータをjsonオブジェクトいパース
    const worldGeojson = await parse(worldData, parser)
 
    return worldGeojson

}

function App() {
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);

  //zip内のGeoJsonの保存先
  const [geoJson, setGeoJson] = useState(null)

   //zipファイルロード
  useEffect(() => {
    const  loadData =  async (url)=>{
        const res = await zipLoader(url, GeoJSONLoader)
        setGeoJson(res)
    }
    
    loadData("./data/world.zip")

}, [])

  return (
    <div>
      <DeckGL
        initialViewState={viewState}
        controller={true}
        layers={renderLayers({data:geoJson})}
      >
      </DeckGL>
      <div className="attribution">
        <a
          href="http://www.openstreetmap.org/about/"
          target="_blank"
          rel="noopener noreferrer"
        >
          © OpenStreetMap
        </a>
      </div>
    </div>
  );
}

export default App
