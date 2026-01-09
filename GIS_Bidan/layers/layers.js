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
var format_Bidan_0 = new ol.format.GeoJSON();
var features_Bidan_0 = format_Bidan_0.readFeatures(json_Bidan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bidan_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Bidan_0.addFeatures(features_Bidan_0);var lyr_Bidan_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Bidan_0, 
                style: style_Bidan_0,
    title: 'Bidan<br />\
    <img src="styles/legend/Bidan_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/Bidan_0_1.png" /> Banyak<br />'
        });

lyr_Bidan_0.setVisible(true);
var layersList = [baseLayer,lyr_Bidan_0];
lyr_Bidan_0.set('fieldAliases', {'WADMKC': 'Kecamatan', 'Bidan': 'Bidan', });
lyr_Bidan_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Bidan': 'TextEdit', });
lyr_Bidan_0.set('fieldLabels', {'WADMKC': 'inline label', 'Bidan': 'inline label', });
lyr_Bidan_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});