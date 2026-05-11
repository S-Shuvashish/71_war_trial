var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_sector11_1 = new ol.format.GeoJSON();
var features_sector11_1 = format_sector11_1.readFeatures(json_sector11_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector11_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector11_1.addFeatures(features_sector11_1);
var lyr_sector11_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector11_1, 
                style: style_sector11_1,
                popuplayertitle: 'sector 11',
                interactive: true,
                title: '<img src="styles/legend/sector11_1.png" /> sector 11'
            });
var format_sector9_2 = new ol.format.GeoJSON();
var features_sector9_2 = format_sector9_2.readFeatures(json_sector9_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector9_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector9_2.addFeatures(features_sector9_2);
var lyr_sector9_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector9_2, 
                style: style_sector9_2,
                popuplayertitle: 'sector 9',
                interactive: true,
                title: '<img src="styles/legend/sector9_2.png" /> sector 9'
            });
var format_sector8_3 = new ol.format.GeoJSON();
var features_sector8_3 = format_sector8_3.readFeatures(json_sector8_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector8_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector8_3.addFeatures(features_sector8_3);
var lyr_sector8_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector8_3, 
                style: style_sector8_3,
                popuplayertitle: 'sector 8',
                interactive: true,
                title: '<img src="styles/legend/sector8_3.png" /> sector 8'
            });
var format_sector7_4 = new ol.format.GeoJSON();
var features_sector7_4 = format_sector7_4.readFeatures(json_sector7_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector7_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector7_4.addFeatures(features_sector7_4);
var lyr_sector7_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector7_4, 
                style: style_sector7_4,
                popuplayertitle: 'sector 7',
                interactive: true,
                title: '<img src="styles/legend/sector7_4.png" /> sector 7'
            });
var format_sector6_5 = new ol.format.GeoJSON();
var features_sector6_5 = format_sector6_5.readFeatures(json_sector6_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector6_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector6_5.addFeatures(features_sector6_5);
var lyr_sector6_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector6_5, 
                style: style_sector6_5,
                popuplayertitle: 'sector 6',
                interactive: true,
                title: '<img src="styles/legend/sector6_5.png" /> sector 6'
            });
var format_sector5_6 = new ol.format.GeoJSON();
var features_sector5_6 = format_sector5_6.readFeatures(json_sector5_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector5_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector5_6.addFeatures(features_sector5_6);
var lyr_sector5_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector5_6, 
                style: style_sector5_6,
                popuplayertitle: 'sector 5',
                interactive: true,
                title: '<img src="styles/legend/sector5_6.png" /> sector 5'
            });
var format_sector4_7 = new ol.format.GeoJSON();
var features_sector4_7 = format_sector4_7.readFeatures(json_sector4_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector4_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector4_7.addFeatures(features_sector4_7);
var lyr_sector4_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector4_7, 
                style: style_sector4_7,
                popuplayertitle: 'sector 4',
                interactive: true,
                title: '<img src="styles/legend/sector4_7.png" /> sector 4'
            });
var format_sector3_8 = new ol.format.GeoJSON();
var features_sector3_8 = format_sector3_8.readFeatures(json_sector3_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector3_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector3_8.addFeatures(features_sector3_8);
var lyr_sector3_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector3_8, 
                style: style_sector3_8,
                popuplayertitle: 'sector 3',
                interactive: true,
                title: '<img src="styles/legend/sector3_8.png" /> sector 3'
            });
var format_sector2_9 = new ol.format.GeoJSON();
var features_sector2_9 = format_sector2_9.readFeatures(json_sector2_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector2_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector2_9.addFeatures(features_sector2_9);
var lyr_sector2_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector2_9, 
                style: style_sector2_9,
                popuplayertitle: 'sector 2',
                interactive: true,
                title: '<img src="styles/legend/sector2_9.png" /> sector 2'
            });
var format_sector1_10 = new ol.format.GeoJSON();
var features_sector1_10 = format_sector1_10.readFeatures(json_sector1_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector1_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector1_10.addFeatures(features_sector1_10);
var lyr_sector1_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector1_10, 
                style: style_sector1_10,
                popuplayertitle: 'sector 1',
                interactive: true,
                title: '<img src="styles/legend/sector1_10.png" /> sector 1'
            });
var format_Sector11_11 = new ol.format.GeoJSON();
var features_Sector11_11 = format_Sector11_11.readFeatures(json_Sector11_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector11_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector11_11.addFeatures(features_Sector11_11);
var lyr_Sector11_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector11_11, 
                style: style_Sector11_11,
                popuplayertitle: 'Sector11',
                interactive: true,
                title: '<img src="styles/legend/Sector11_11.png" /> Sector11'
            });
var format_Sector9_12 = new ol.format.GeoJSON();
var features_Sector9_12 = format_Sector9_12.readFeatures(json_Sector9_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector9_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector9_12.addFeatures(features_Sector9_12);
var lyr_Sector9_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector9_12, 
                style: style_Sector9_12,
                popuplayertitle: 'Sector9',
                interactive: true,
                title: '<img src="styles/legend/Sector9_12.png" /> Sector9'
            });
var format_Sector8_13 = new ol.format.GeoJSON();
var features_Sector8_13 = format_Sector8_13.readFeatures(json_Sector8_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector8_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector8_13.addFeatures(features_Sector8_13);
var lyr_Sector8_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector8_13, 
                style: style_Sector8_13,
                popuplayertitle: 'Sector8',
                interactive: true,
                title: '<img src="styles/legend/Sector8_13.png" /> Sector8'
            });
var format_Sector7_14 = new ol.format.GeoJSON();
var features_Sector7_14 = format_Sector7_14.readFeatures(json_Sector7_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector7_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector7_14.addFeatures(features_Sector7_14);
var lyr_Sector7_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector7_14, 
                style: style_Sector7_14,
                popuplayertitle: 'Sector7',
                interactive: true,
                title: '<img src="styles/legend/Sector7_14.png" /> Sector7'
            });
var format_Sector6_15 = new ol.format.GeoJSON();
var features_Sector6_15 = format_Sector6_15.readFeatures(json_Sector6_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector6_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector6_15.addFeatures(features_Sector6_15);
var lyr_Sector6_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector6_15, 
                style: style_Sector6_15,
                popuplayertitle: 'Sector6',
                interactive: true,
                title: '<img src="styles/legend/Sector6_15.png" /> Sector6'
            });
var format_Sector5_16 = new ol.format.GeoJSON();
var features_Sector5_16 = format_Sector5_16.readFeatures(json_Sector5_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector5_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector5_16.addFeatures(features_Sector5_16);
var lyr_Sector5_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector5_16, 
                style: style_Sector5_16,
                popuplayertitle: 'Sector5',
                interactive: true,
                title: '<img src="styles/legend/Sector5_16.png" /> Sector5'
            });
var format_sector4_17 = new ol.format.GeoJSON();
var features_sector4_17 = format_sector4_17.readFeatures(json_sector4_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector4_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector4_17.addFeatures(features_sector4_17);
var lyr_sector4_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector4_17, 
                style: style_sector4_17,
                popuplayertitle: 'sector4',
                interactive: true,
                title: '<img src="styles/legend/sector4_17.png" /> sector4'
            });
var format_Sector3_18 = new ol.format.GeoJSON();
var features_Sector3_18 = format_Sector3_18.readFeatures(json_Sector3_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector3_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector3_18.addFeatures(features_Sector3_18);
var lyr_Sector3_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector3_18, 
                style: style_Sector3_18,
                popuplayertitle: 'Sector3',
                interactive: true,
                title: '<img src="styles/legend/Sector3_18.png" /> Sector3'
            });
var format_Sector2_19 = new ol.format.GeoJSON();
var features_Sector2_19 = format_Sector2_19.readFeatures(json_Sector2_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector2_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector2_19.addFeatures(features_Sector2_19);
var lyr_Sector2_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector2_19, 
                style: style_Sector2_19,
                popuplayertitle: 'Sector2',
                interactive: true,
                title: '<img src="styles/legend/Sector2_19.png" /> Sector2'
            });
var format_Sector1_20 = new ol.format.GeoJSON();
var features_Sector1_20 = format_Sector1_20.readFeatures(json_Sector1_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector1_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector1_20.addFeatures(features_Sector1_20);
var lyr_Sector1_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector1_20, 
                style: style_Sector1_20,
                popuplayertitle: 'Sector1',
                interactive: true,
                title: '<img src="styles/legend/Sector1_20.png" /> Sector1'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_sector11_1.setVisible(true);lyr_sector9_2.setVisible(true);lyr_sector8_3.setVisible(true);lyr_sector7_4.setVisible(true);lyr_sector6_5.setVisible(true);lyr_sector5_6.setVisible(true);lyr_sector4_7.setVisible(true);lyr_sector3_8.setVisible(true);lyr_sector2_9.setVisible(true);lyr_sector1_10.setVisible(true);lyr_Sector11_11.setVisible(true);lyr_Sector9_12.setVisible(true);lyr_Sector8_13.setVisible(true);lyr_Sector7_14.setVisible(true);lyr_Sector6_15.setVisible(true);lyr_Sector5_16.setVisible(true);lyr_sector4_17.setVisible(true);lyr_Sector3_18.setVisible(true);lyr_Sector2_19.setVisible(true);lyr_Sector1_20.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_sector11_1,lyr_sector9_2,lyr_sector8_3,lyr_sector7_4,lyr_sector6_5,lyr_sector5_6,lyr_sector4_7,lyr_sector3_8,lyr_sector2_9,lyr_sector1_10,lyr_Sector11_11,lyr_Sector9_12,lyr_Sector8_13,lyr_Sector7_14,lyr_Sector6_15,lyr_Sector5_16,lyr_sector4_17,lyr_Sector3_18,lyr_Sector2_19,lyr_Sector1_20];
lyr_sector11_1.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector9_2.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector8_3.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector7_4.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector6_5.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector5_6.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector4_7.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector3_8.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector2_9.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_sector1_10.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_Sector11_11.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector9_12.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector8_13.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector7_14.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector6_15.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector5_16.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_sector4_17.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector3_18.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector2_19.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector1_20.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_sector11_1.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector9_2.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector8_3.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector7_4.set('fieldImages', {'Dist_name': '', });
lyr_sector6_5.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector5_6.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector4_7.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector3_8.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector2_9.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_sector1_10.set('fieldImages', {'Dist_name': 'TextEdit', });
lyr_Sector11_11.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_Sector9_12.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_Sector8_13.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_Sector7_14.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_Sector6_15.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_Sector5_16.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_sector4_17.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_Sector3_18.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector2_19.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_Sector1_20.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Image': '', 'Operation': '', });
lyr_sector11_1.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector9_2.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector8_3.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector7_4.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector6_5.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector5_6.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector4_7.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector3_8.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector2_9.set('fieldLabels', {'Dist_name': 'no label', });
lyr_sector1_10.set('fieldLabels', {'Dist_name': 'no label', });
lyr_Sector11_11.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector9_12.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector8_13.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector7_14.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector6_15.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector5_16.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_sector4_17.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector3_18.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector2_19.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector1_20.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Image': 'no label', 'Operation': 'no label', });
lyr_Sector1_20.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});