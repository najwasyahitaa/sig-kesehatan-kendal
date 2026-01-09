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
var format_Farmasi_0 = new ol.format.GeoJSON();
var features_Farmasi_0 = format_Farmasi_0.readFeatures(json_Farmasi_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Farmasi_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Farmasi_0.addFeatures(features_Farmasi_0);var lyr_Farmasi_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Farmasi_0, 
                style: style_Farmasi_0,
    title: 'Farmasi<br />\
    <img src="styles/legend/Farmasi_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/Farmasi_0_1.png" /> Banyak<br />'
        });

lyr_Farmasi_0.setVisible(true);
var layersList = [baseLayer,lyr_Farmasi_0];
lyr_Farmasi_0.set('fieldAliases', {'WADMKC': 'Kecamatan', 'Farmasi': 'Farmasi', });
lyr_Farmasi_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Farmasi': 'TextEdit', });
lyr_Farmasi_0.set('fieldLabels', {'WADMKC': 'inline label', 'Farmasi': 'inline label', });
lyr_Farmasi_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});