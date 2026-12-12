/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import type {RNTesterModuleExample} from '../../types/RNTesterTypes';

import RNTesterButton from '../../components/RNTesterButton';
import RNTesterText from '../../components/RNTesterText';
import * as React from 'react';
import {useState} from 'react';
import {Modal, StyleSheet, TextInput, View} from 'react-native';

function Playground() {
  const [visible, setVisible] = useState(false);
  const [dimmed, setDimmed] = useState(false);
  const [workaround, setWorkaround] = useState(false);
  const [shown, setShown] = useState(0);
  const [dismissed, setDismissed] = useState(0);

  return (
    <View style={styles.container}>
      <RNTesterText>{`visible: ${String(visible)}`}</RNTesterText>
      <RNTesterText>{`dimmed: ${String(dimmed)}`}</RNTesterText>
      <RNTesterText>{`onShow: ${shown}, onDismiss: ${dismissed}`}</RNTesterText>
      <RNTesterButton onPress={() => setWorkaround(value => !value)}>
        {`collapsable={false}: ${workaround ? 'on' : 'off'}`}
      </RNTesterButton>

      <View
        collapsable={workaround ? false : undefined}
        style={dimmed ? styles.dimmed : undefined}>
        <RNTesterText>This View holds the Modal</RNTesterText>
        <Modal
          animationType="slide"
          transparent={true}
          visible={visible}
          onShow={() => setShown(n => n + 1)}
          onDismiss={() => setDismissed(n => n + 1)}
          onRequestClose={() => setVisible(false)}>
          <View style={styles.sheet}>
            <TextInput placeholder="Type here" style={styles.input} />
            <RNTesterButton onPress={() => setDimmed(true)}>
              Dim the View
            </RNTesterButton>
            <RNTesterButton onPress={() => setVisible(false)}>
              Close
            </RNTesterButton>
          </View>
        </Modal>
      </View>

      <RNTesterButton
        onPress={() => {
          setDimmed(false);
          setShown(0);
          setDismissed(0);
          setVisible(true);
        }}>
        Open the Modal
      </RNTesterButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    gap: 10,
  },
  dimmed: {
    opacity: 0.4,
  },
  input: {
    borderWidth: 1,
    padding: 10,
  },
  sheet: {
    backgroundColor: 'gold',
    marginTop: 360,
    padding: 10,
  },
});

export default {
  title: 'Playground',
  name: 'playground',
  description: 'Test out new features and ideas.',
  render: (): React.Node => <Playground />,
} as RNTesterModuleExample;
