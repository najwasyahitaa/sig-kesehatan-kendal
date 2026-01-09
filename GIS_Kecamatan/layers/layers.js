var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_LapakGIS_Batas_Kecamatan_2024_0 = new ol.format.GeoJSON();
var features_LapakGIS_Batas_Kecamatan_2024_0 = format_LapakGIS_Batas_Kecamatan_2024_0.readFeatures(json_LapakGIS_Batas_Kecamatan_2024_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIS_Batas_Kecamatan_2024_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIS_Batas_Kecamatan_2024_0.addFeatures(features_LapakGIS_Batas_Kecamatan_2024_0);var lyr_LapakGIS_Batas_Kecamatan_2024_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIS_Batas_Kecamatan_2024_0, 
                style: style_LapakGIS_Batas_Kecamatan_2024_0,
    title: 'LapakGIS_Batas_Kecamatan_2024<br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_0.png" />  Sedikit (40 - 72)<br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_1.png" />  Sedang (72 - 176)<br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_2.png" />  Banyak (176 - 650)<br />'
        });

lyr_LapakGIS_Batas_Kecamatan_2024_0.setVisible(true);
var layersList = [baseLayer,lyr_LapakGIS_Batas_Kecamatan_2024_0];
lyr_LapakGIS_Batas_Kecamatan_2024_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'Puskesmas': 'Puskesmas', 'Dokter': 'Dokter', 'Perawat': 'Perawat', 'Bidan': 'Bidan', 'Farmasi': 'Farmasi', 'Ahli_Gizi': 'Ahli_Gizi', 'Total': 'Total', });
lyr_LapakGIS_Batas_Kecamatan_2024_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Puskesmas': 'TextEdit', 'Dokter': 'TextEdit', 'Perawat': 'TextEdit', 'Bidan': 'TextEdit', 'Farmasi': 'TextEdit', 'Ahli_Gizi': 'TextEdit', 'Total': 'TextEdit', });
lyr_LapakGIS_Batas_Kecamatan_2024_0.set('fieldLabels', {'WADMKC': 'inline label', 'Puskesmas': 'header label', 'Dokter': 'inline label', 'Perawat': 'inline label', 'Bidan': 'inline label', 'Farmasi': 'inline label', 'Ahli_Gizi': 'inline label', 'Total': 'inline label', });
lyr_LapakGIS_Batas_Kecamatan_2024_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});