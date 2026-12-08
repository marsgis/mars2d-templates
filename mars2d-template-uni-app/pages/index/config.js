export const mapOptions = {
  zoom: 13,
  center: { lng: 117.240601, lat: 31.827107 },
  minZoom: 2,
  maxZoom: 18,
  centerAutoLevel: 15,
  control: {
    scale: true,
    layers: { position: "topleft" },
    zoom: { position: "bottomleft" },
    toolBar: { position: "bottomleft" },
  },
  basemaps: [
    {
      id: 10,
      name: "地图底图",
      type: "group",
    },
    {
      pid: 10,
      name: "天地图电子",
      icon: "img/basemaps/tianditumap.png",
      type: "group",
      layers: [
        {
          name: "底图",
          type: "tdt",
          layer: "vec_d",
          key: ["bcc62222fc634ec736589c483de933e6"],
        },
        {
          name: "注记",
          type: "tdt",
          layer: "vec_z",
          key: ["bcc62222fc634ec736589c483de933e6"],
        },
      ],
      show: true,
    },
    {
      pid: 10,
      name: "天地图卫星",
      icon: "img/basemaps/tiandituimage.png",
      type: "group",
      layers: [
        {
          name: "底图",
          type: "tdt",
          layer: "img_d",
          key: ["bcc62222fc634ec736589c483de933e6"],
        },
        {
          name: "注记",
          type: "tdt",
          layer: "img_z",
          key: ["bcc62222fc634ec736589c483de933e6"],
        },
      ],
    },
    {
      pid: 10,
      name: "天地图地形",
      icon: "img/basemaps/tianditudem.png",
      type: "tdt",
      layer: "ter",
      key: ["bcc62222fc634ec736589c483de933e6"],
      maxNativeZoom: 14,
      errorTileUrl: "img/tile/errortile.png",
    },
    {
      pid: 10,
      name: "OSM地图",
      type: "xyz",
      url: "http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      subdomains: "abc",
      icon: "img/basemaps/bingmap.png",
    },
    {
      id: 2021,
      pid: 10,
      name: "高德地图",
      type: "gaode",
      layer: "vec",
      icon: "img/basemaps/bingmap.png",
    },
    {
      pid: 10,
      name: "高德卫星",
      type: "group",
      icon: "img/basemaps/googleimage.png",
      layers: [
        {
          name: "底图",
          type: "gaode",
          layer: "img_d",
        },
        {
          name: "注记",
          type: "gaode",
          layer: "img_z",
        },
      ],
    },
    {
      pid: 10,
      name: "ArcGIS地图",
      type: "tile",
      url: "http://map.geoq.cn/ArcGIS/rest/services/ChinaOnlineCommunity/MapServer/tile/{z}/{y}/{x}",
      chinaCRS: "GCJ02",
      icon: "img/basemaps/bd-c-googlelite.png",
    },
    {
      pid: 10,
      name: "ArcGIS卫星",
      type: "arcgis",
      url: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer",
      icon: "img/basemaps/bingimage.png",
    },
    {
      pid: 10,
      name: "mapbox深色",
      type: "mapbox",
      username: "marsgis",
      styleId: "cki0a2mtc2vyo1bqu76p8ks8m",
      icon: "img/basemaps/bd-c-light.png",
    },
    {
      pid: 10,
      name: "mapbox影像",
      type: "mapbox",
      username: "marsgis",
      styleId: "cki0adkar2b0e19mv9tpiewld",
      icon: "img/basemaps/bingimage.png",
    },
    {
      pid: 10,
      name: "灰色地图",
      type: "arcgis",
      url: "http://map.geoq.cn/ArcGIS/rest/services/ChinaOnlineStreetGray/MapServer",
      chinaCRS: "GCJ02",
      icon: "img/basemaps/bd-c-grayscale.png",
    },
    {
      id: 2017,
      pid: 10,
      name: "蓝色地图",
      type: "arcgis",
      url: "http://map.geoq.cn/ArcGIS/rest/services/ChinaOnlineStreetPurplishBlue/MapServer",
      chinaCRS: "GCJ02",
      icon: "img/basemaps/bd-c-midnight.png",
    },
  ],
  operationallayers: [
    { id: 20, name: "辅助图层", type: "group" },
    { pid: 20, name: "实时路况", type: "gaode", layer: "time" },
    { pid: 20, name: "经纬网", type: "graticule" },

    {
      id: 40,
      name: "栅格数据",
      type: "group",
    },
    {
      id: 4030,
      pid: 40,
      name: "PBF矢量瓦片",
      type: "group",
    },
    {
      "pid": 4030,
      "name": "规划图",
      "type": "pbf",
      "url": "https://server.mars3d.cn/mars3d-server/mvt/hefei/guihua/{z}/{x}/{y}.pbf?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "interactive": true,
      "style": {
        "color": "rgba(110, 110, 110, 255)",
        "opacity": 1,
        "weight": 1,
        "fill": true,
        "fillColor": "rgba(205, 233, 247, 255)",
        "fillOpacity": 1
      },
      "zIndex": 999,
      "popup": "{用地名称}"
    },

    {
      id: 4020,
      pid: 40,
      name: "OGC WMS数据",
      type: "group",
    },
    {
      "pid": 4020,
      "name": "教育设施点",
      "type": "wms",
      "url": "https://server.mars3d.cn/mars3d-server/wms/hefei/xiangmu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "layers": "xiangmu",
      "cql_filter": "\"设施类型\" IN ('小学','初中','高中','九年制','十二年制','完中','国际学校','特教','素质教育')",
      "transparent": true,
      "format": "image/png",
      "compare": {
        "url": "https://server.mars3d.cn/mars3d-server/wms/hefei/guidao?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
        "layers": "guidao",
        "cql_filter": "INCLUDE"
      }
    },

    {
      "pid": 4020,
      "name": "轨道交通线",
      "type": "wms",
      "url": "https://server.mars3d.cn/mars3d-server/wms/hefei/guidao?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "layers": "guidao",
      "transparent": true,
      "format": "image/png"
    },
    {
      "pid": 4020,
      "name": "建筑物面",
      "type": "wms",
      "url": "https://server.mars3d.cn/mars3d-server/wms/hefei/jianzhuwu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "layers": "jianzhuwu",
      "transparent": true,
      "format": "image/png"
    },
    {
      "id": 1987,
      "pid": 4020,
      "name": "规划面",
      "type": "wms",
      "url": "https://server.mars3d.cn/mars3d-server/wms/hefei/guihua?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "layers": "guihua",
      "transparent": true,
      "format": "image/png"
    },
    {
      id: 4010,
      pid: 40,
      name: "ArcGIS Dynamic",
      type: "group",
    },

    {
      "pid": 4010,
      "name": "规划图",
      "type": "arcgis_dynamic",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/guihua/MapServer?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "f": "image",
      "identifyGeometryFormat": "xy",
      "opacity": 0.7,
      "highlight": {
        "fill": true,
        "fillColor": "#000dfc",
        "fillOpacity": 0.3,
        "outline": true,
        "outlineWidth": 2,
        "outlineColor": "#254dc4",
        "outlineOpacity": 1
      },
      "popup": "all"
    },
    {
      "pid": 4010,
      "name": "建筑物",
      "type": "arcgis_dynamic",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/jianzhuwu/MapServer?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "f": "image",
      "identifyGeometryFormat": "xy",
      "layers": [
        0
      ],
      "highlight": {
        "fill": false,
        "outline": true,
        "outlineWidth": 2,
        "outlineColor": "#FF0000",
        "outlineOpacity": 1
      },
      "popup": "all"
    },
    {
      "pid": 4010,
      "name": "轨道交通",
      "type": "arcgis_dynamic",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/guidao/MapServer?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "layers": [
        0
      ],
      "popup": "{名称}<br>起终点：{起终点}",
      "f": "image",
      "identifyGeometryFormat": "xy"
    },

    {
      id: 30,
      name: "矢量数据",
      type: "group",
    },
    {
      id: 3030,
      pid: 30,
      name: "GeoJSON数据",
      type: "group",
    },
    {
      "pid": 3030,
      "name": "全国省界",
      "type": "geojson",
      "url": "https://server.mars3d.cn/mars3d-server/file/vector/geojson/areas/100000_full.json",
      "symbol": {
        "type": "polyline",
        "styleOptions": {
          "width": 2,
          "color": "#ff0000",
          "dashArray": "5 10"
        }
      },
      "popup": "all"
    },

    {
      "pid": 3030,
      "name": "用地规划",
      "type": "geojson",
      "url": "https://server.mars3d.cn/mars3d-server/file/vector/geojson/guihua.json",
      "symbol": {
        "type": "polygon",
        "styleOptions": {
          "fillOpacity": 0.6,
          "fillColor": "#0000FF",
          "outline": false
        },
        "styleField": "类型",
        "styleFieldOptions": {
          "一类居住用地": {
            "fillColor": "#FFDF7F"
          },
          "二类居住用地": {
            "fillColor": "#FFFF00"
          },
          "社区服务用地": {
            "fillColor": "#FF6A38"
          },
          "幼托用地": {
            "fillColor": "#FF6A38"
          },
          "商住混合用地": {
            "fillColor": "#FF850A"
          },
          "行政办公用地": {
            "fillColor": "#FF00FF"
          },
          "文化设施用地": {
            "fillColor": "#FF00FF"
          },
          "小学用地": {
            "fillColor": "#FF7FFF"
          },
          "初中用地": {
            "fillColor": "#FF7FFF"
          },
          "体育场用地": {
            "fillColor": "#00A57C"
          },
          "医院用地": {
            "fillColor": "#A5527C"
          },
          "社会福利用地": {
            "fillColor": "#FF7F9F"
          },
          "商业用地": {
            "fillColor": "#FF0000"
          },
          "商务用地": {
            "fillColor": "#7F0000"
          },
          "营业网点用地": {
            "fillColor": "#FF7F7F"
          },
          "一类工业用地": {
            "fillColor": "#A57C52"
          },
          "社会停车场用地": {
            "fillColor": "#C0C0C0"
          },
          "通信用地": {
            "fillColor": "#007CA5"
          },
          "排水用地": {
            "fillColor": "#00BFFF"
          },
          "公园绿地": {
            "fillColor": "#00FF00"
          },
          "防护绿地": {
            "fillColor": "#007F00"
          },
          "河流水域": {
            "fillColor": "#7FFFFF"
          },
          "配建停车场": {
            "fillColor": "#ffffff"
          },
          "道路用地": {
            "fillColor": "#ffffff"
          }
        }
      },
      "popup": "类型:{类型}"
    },

    {
      id: 3010,
      pid: 30,
      name: "ArcGIS Feature",
      type: "group",
    },

    {
      "pid": 3010,
      "name": "公共文化设施",
      "type": "arcgis_feature",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/xiangmu/FeatureServer/0",
      "popup": "<p>名称:{项目名称}<br>地址:{具体位置}</p>",
      "symbol": {
        "styleOptions": {
          "image": "img/marker/mark3.png",
          "width": 32,
          "height": 44
        }
      },
      "token": "mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "where": "项目类型 = '公共文化设施'"
    },
    {
      "pid": 3010,
      "name": "公共教育设施",
      "type": "arcgis_feature",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/xiangmu/FeatureServer/0",
      "popup": [
        {
          "field": "项目名称",
          "name": "项目名称"
        },
        {
          "field": "具体位置",
          "name": "具体位置"
        },
        {
          "field": "设施类型",
          "name": "设施类型"
        }
      ],
      "symbol": {
        "styleOptions": {
          "image": "img/marker/mark1.png",
          "width": 32,
          "height": 44
        },
        "styleField": "项目名称",
        "styleFieldOptions": {
          "吴小郢小学": {
            "image": "img/marker/mark2.png",
            "shadowUrl": "img/marker/emergency.gif",
            "shadowSize": [
              100,
              100
            ],
            "shadowAnchor": [
              50,
              50
            ]
          },
          "六十一中 (南区)": {
            "image": "img/marker/mark3.png"
          },
          "四十八中徽州大道校区": {
            "image": "img/marker/mark4.png"
          }
        }
      },
      "token": "mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "where": "项目类型 = '公共教育设施'"
    },
    {
      "pid": 3010,
      "name": "医疗卫生设施",
      "type": "arcgis_feature",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/xiangmu/FeatureServer/0",
      "popup": {
        "type": "iframe",
        "url": "https://www.marsgis.cn/?id={OBJECTID}&name={项目名称}",
        "width": 600,
        "height": 400
      },
      "symbol": {
        "styleOptions": {
          "iconFont": "fa fa-plus-square",
          "color": "#FF0000",
          "width": 30
        },
        "styleField": "项目名称",
        "styleFieldOptions": {
          "合肥市第二人民医院老年护理院": {
            "iconFont": "fa fa-plus-square",
            "color": "#FC4E2A"
          },
          "合肥市第一人民医院老年护理院": {
            "color": "#E31A1C"
          },
          "市口腔医院望湖分院": {
            "color": "#BD0026"
          },
          "市妇幼保健院滨湖分院": {
            "color": "#800026"
          }
        }
      },
      "token": "mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      "where": "项目类型 = '医疗卫生设施'"
    },

    {
      "pid": 3010,
      "name": "轨道交通线",
      "type": "arcgis_feature",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/guidao/FeatureServer/0",
      "popup": "名称:{名称}<br>起终点:{起终点}",
      "symbol": {
        "styleOptions": {
          "width": 6,
          "color": "#000000",
          "dashArray": "10 20"
        }
      },
      "token": "mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
    },

    {
      "pid": 3010,
      "name": "社区面",
      "type": "arcgis_feature",
      "url": "https://server.mars3d.cn/mars3d-server/arcgis/hefei/shequ/FeatureServer/0",
      "simplifyFactor": 0.35,
      "precision": 5,
      "popup": [
        {
          "field": "name",
          "name": "社区"
        },
        {
          "field": "area",
          "name": "区县"
        },
        {
          "field": "SSJD",
          "name": "街道"
        }
      ],
      "symbol": {
        "styleOptions": {
          "fillColor": "#FED976",
          "fillOpacity": 0.7,
          "outlineColor": "white",
          "outlineOpacity": 1,
          "outlineWidth": 2
        },
        "styleField": "area",
        "styleFieldOptions": {
          "庐阳区": {
            "fillColor": "#FD8D3C"
          },
          "瑶海区": {
            "fillColor": "#FC4E2A"
          },
          "蜀山区": {
            "fillColor": "#E31A1C"
          },
          "包河区": {
            "fillColor": "#BD0026"
          }
        }
      },
      "token": "mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
    },
    {
      id: 3020,
      pid: 30,
      name: "OGC WFS数据",
      type: "group",
    },
    {
      "pid": 3020,
      "name": "建筑物",
      "type": "geojson",
      "url": "https://server.mars3d.cn/mars3d-server/wfs/hefei/jianzhuwu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd&service=WFS&request=GetFeature&version=2.0.0&typeNames=jianzhuwu&outputFormat=application%2Fjson&srsName=CRS%3A84&count=500&bbox=117.08%2C31.74%2C117.36%2C31.95%2CCRS%3A84",
      "minZoom": 15,
      "symbol": {
        "styleOptions": {
          "fillColor": "#3388ff",
          "fillOpacity": 0.3,
          "outlineColor": "#0000FF",
          "outlineOpacity": 1,
          "outlineWidth": 1
        }
      },
      "popup": "all"
    },
    {
      "pid": 3020,
      "name": "合肥建筑物面",
      "type": "geojson",
      "url": "https://server.mars3d.cn/mars3d-server/wfs/hefei/jianzhuwu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd&service=WFS&request=GetFeature&version=2.0.0&typeNames=jianzhuwu&outputFormat=application%2Fjson&srsName=CRS%3A84&count=500&bbox=117.08%2C31.74%2C117.36%2C31.95%2CCRS%3A84",
      "symbol": {
        "styleOptions": {
          "color": "#ff0000",
          "opacity": 1,
          "width": 3,
          "dashArray": "5, 10"
        },
        "type": "polygon"
      },
      "popup": [
        {
          "field": "gml_id",
          "name": "要素标识"
        },
        {
          "field": "height",
          "name": "高度"
        }
      ],
      "minZoom": 15
    },
    {
      "pid": 3020,
      "name": "项目设施点",
      "type": "geojson",
      "url": "https://server.mars3d.cn/mars3d-server/wfs/hefei/xiangmu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd&service=WFS&request=GetFeature&version=2.0.0&typeNames=xiangmu&outputFormat=application%2Fjson&srsName=CRS%3A84&count=500&bbox=117.08%2C31.74%2C117.36%2C31.95%2CCRS%3A84",
      "symbol": {
        "styleOptions": {
          "image": "img/marker/mark1.png",
          "width": 32,
          "height": 44
        }
      },
      "popup": [
        {
          "field": "项目名称",
          "name": "项目名称"
        },
        {
          "field": "项目类型",
          "name": "项目类型"
        },
        {
          "field": "设施类型",
          "name": "设施类型"
        },
        {
          "field": "设施级别",
          "name": "设施级别"
        },
        {
          "field": "所在区县",
          "name": "所在区县"
        },
        {
          "field": "具体位置",
          "name": "具体位置"
        },
        {
          "field": "建设内容",
          "name": "建设内容"
        }
      ]
    },

    { id: 99, name: "数据图层", type: "group" },
  ],
};
