<?php

namespace Admi;

/**
 * MaVentas
 *
 * @Table(name="ma_ventas")
 * @Entity
 */
class MaVentas
{
    public function getASClassName()
    {
        return 'Admi.MaVentas';
    }

    /**
     * @var string $folio
     *
     * @Column(name="folio", type="string", length=20, nullable=false)
     * @Id
     */
    public $folio;

    /**
     * @var date $fVenta
     *
     * @Column(name="f_venta", type="date", nullable=false)
     */
    public $fVenta;

    /**
     * @var date $fVencim
     *
     * @Column(name="f_vencim", type="date", nullable=true)
     */
    public $fVencim;

    /**
     * @var date $fSurte
     *
     * @Column(name="f_surte", type="date", nullable=true)
     */
    public $fSurte;

    /**
     * @var string $cveCte
     *
     * @Column(name="cve_cte", type="string", length=6, nullable=true)
     */
    public $cveCte;

    /**
     * @var string $cveCns
     *
     * @Column(name="cve_cns", type="string", length=2, nullable=true)
     */
    public $cveCns;

    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=3, nullable=true)
     */
    public $cveAlm;

    /**
     * @var string $cveVnd
     *
     * @Column(name="cve_vnd", type="string", length=4, nullable=true)
     */
    public $cveVnd;

    /**
     * @var string $cveRep
     *
     * @Column(name="cve_rep", type="string", length=4, nullable=true)
     */
    public $cveRep;

    /**
     * @var string $refEmb
     *
     * @Column(name="ref_emb", type="string", length=15, nullable=true)
     */
    public $refEmb;

    /**
     * @var string $refere
     *
     * @Column(name="refere", type="string", length=9, nullable=true)
     */
    public $refere;

    /**
     * @var string $nombre
     *
     * @Column(name="nombre", type="string", length=50, nullable=true)
     */
    public $nombre;

    /**
     * @var string $domici
     *
     * @Column(name="domici", type="string", length=40, nullable=true)
     */
    public $domici;

    /**
     * @var string $coloni
     *
     * @Column(name="coloni", type="string", length=25, nullable=true)
     */
    public $coloni;

    /**
     * @var string $munici
     *
     * @Column(name="munici", type="string", length=20, nullable=true)
     */
    public $munici;

    /**
     * @var string $estado
     *
     * @Column(name="estado", type="string", length=3, nullable=true)
     */
    public $estado;

    /**
     * @var string $pais
     *
     * @Column(name="pais", type="string", length=3, nullable=true)
     */
    public $pais;

    /**
     * @var string $rfc
     *
     * @Column(name="rfc", type="string", length=15, nullable=true)
     */
    public $rfc;

    /**
     * @var decimal $subtot
     *
     * @Column(name="subtot", type="decimal", nullable=true)
     */
    public $subtot;

    /**
     * @var decimal $impues
     *
     * @Column(name="impues", type="decimal", nullable=true)
     */
    public $impues;

    /**
     * @var decimal $total
     *
     * @Column(name="total", type="decimal", nullable=true)
     */
    public $total;

    /**
     * @var decimal $descto
     *
     * @Column(name="descto", type="decimal", nullable=true)
     */
    public $descto;

    /**
     * @var decimal $saldo
     *
     * @Column(name="saldo", type="decimal", nullable=true)
     */
    public $saldo;

    /**
     * @var decimal $costo
     *
     * @Column(name="costo", type="decimal", nullable=true)
     */
    public $costo;

    /**
     * @var decimal $costop
     *
     * @Column(name="costop", type="decimal", nullable=true)
     */
    public $costop;

    /**
     * @var string $conApl
     *
     * @Column(name="con_apl", type="string", length=6, nullable=true)
     */
    public $conApl;

    /**
     * @var string $folApl
     *
     * @Column(name="fol_apl", type="string", length=9, nullable=true)
     */
    public $folApl;

    /**
     * @var string $status
     *
     * @Column(name="status", type="string", length=1, nullable=false)
     */
    public $status;

    /**
     * @var string $conPag
     *
     * @Column(name="con_pag", type="string", length=2, nullable=true)
     */
    public $conPag;

    /**
     * @var string $impDes
     *
     * @Column(name="imp_des", type="string", length=1, nullable=true)
     */
    public $impDes;

    /**
     * @var decimal $cargos1
     *
     * @Column(name="cargos1", type="decimal", nullable=true)
     */
    public $cargos1;

    /**
     * @var decimal $cargos2
     *
     * @Column(name="cargos2", type="decimal", nullable=true)
     */
    public $cargos2;

    /**
     * @var decimal $cargos3
     *
     * @Column(name="cargos3", type="decimal", nullable=true)
     */
    public $cargos3;

    /**
     * @var decimal $cargos4
     *
     * @Column(name="cargos4", type="decimal", nullable=true)
     */
    public $cargos4;

    /**
     * @var decimal $cargos5
     *
     * @Column(name="cargos5", type="decimal", nullable=true)
     */
    public $cargos5;

    /**
     * @var string $obser1
     *
     * @Column(name="obser1", type="string", length=80, nullable=true)
     */
    public $obser1;

    /**
     * @var string $obser2
     *
     * @Column(name="obser2", type="string", length=30, nullable=true)
     */
    public $obser2;

    /**
     * @var string $obser3
     *
     * @Column(name="obser3", type="string", length=30, nullable=true)
     */
    public $obser3;

    /**
     * @var string $obser4
     *
     * @Column(name="obser4", type="string", length=30, nullable=true)
     */
    public $obser4;

    /**
     * @var string $cveMon
     *
     * @Column(name="cve_mon", type="string", length=2, nullable=true)
     */
    public $cveMon;

    /**
     * @var decimal $tipCam
     *
     * @Column(name="tip_cam", type="decimal", nullable=true)
     */
    public $tipCam;

    /**
     * @var string $codImp1
     *
     * @Column(name="cod_imp1", type="string", length=2, nullable=true)
     */
    public $codImp1;

    /**
     * @var decimal $subImp1
     *
     * @Column(name="sub_imp1", type="decimal", nullable=true)
     */
    public $subImp1;

    /**
     * @var decimal $dctImp1
     *
     * @Column(name="dct_imp1", type="decimal", nullable=true)
     */
    public $dctImp1;

    /**
     * @var string $codImp2
     *
     * @Column(name="cod_imp2", type="string", length=2, nullable=true)
     */
    public $codImp2;

    /**
     * @var decimal $subImp2
     *
     * @Column(name="sub_imp2", type="decimal", nullable=true)
     */
    public $subImp2;

    /**
     * @var decimal $dctImp2
     *
     * @Column(name="dct_imp2", type="decimal", nullable=true)
     */
    public $dctImp2;

    /**
     * @var string $codImp3
     *
     * @Column(name="cod_imp3", type="string", length=2, nullable=true)
     */
    public $codImp3;

    /**
     * @var decimal $subImp3
     *
     * @Column(name="sub_imp3", type="decimal", nullable=true)
     */
    public $subImp3;

    /**
     * @var decimal $dctImp3
     *
     * @Column(name="dct_imp3", type="decimal", nullable=true)
     */
    public $dctImp3;

    /**
     * @var string $codImp4
     *
     * @Column(name="cod_imp4", type="string", length=2, nullable=true)
     */
    public $codImp4;

    /**
     * @var decimal $subImp4
     *
     * @Column(name="sub_imp4", type="decimal", nullable=true)
     */
    public $subImp4;

    /**
     * @var decimal $dctImp4
     *
     * @Column(name="dct_imp4", type="decimal", nullable=true)
     */
    public $dctImp4;

    /**
     * @var string $conInv
     *
     * @Column(name="con_inv", type="string", length=5, nullable=true)
     */
    public $conInv;

    /**
     * @var smallint $uCaptura
     *
     * @Column(name="u_captura", type="smallint", nullable=true)
     */
    public $uCaptura;

    /**
     * @var smallint $uAutcxc
     *
     * @Column(name="u_autcxc", type="smallint", nullable=true)
     */
    public $uAutcxc;

    /**
     * @var smallint $uAutpre
     *
     * @Column(name="u_autpre", type="smallint", nullable=true)
     */
    public $uAutpre;

    /**
     * @var smallint $uAutger
     *
     * @Column(name="u_autger", type="smallint", nullable=true)
     */
    public $uAutger;

    /**
     * @var smallint $uLibera
     *
     * @Column(name="u_libera", type="smallint", nullable=true)
     */
    public $uLibera;

    /**
     * @var smallint $uAsigna
     *
     * @Column(name="u_asigna", type="smallint", nullable=true)
     */
    public $uAsigna;

    /**
     * @var date $fCaptura
     *
     * @Column(name="f_captura", type="date", nullable=true)
     */
    public $fCaptura;

    /**
     * @var date $fAutcxc
     *
     * @Column(name="f_autcxc", type="date", nullable=true)
     */
    public $fAutcxc;

    /**
     * @var date $fAutpre
     *
     * @Column(name="f_autpre", type="date", nullable=true)
     */
    public $fAutpre;

    /**
     * @var date $fAutger
     *
     * @Column(name="f_autger", type="date", nullable=true)
     */
    public $fAutger;

    /**
     * @var date $fLibera
     *
     * @Column(name="f_libera", type="date", nullable=true)
     */
    public $fLibera;

    /**
     * @var date $fAsigna
     *
     * @Column(name="f_asigna", type="date", nullable=true)
     */
    public $fAsigna;

    /**
     * @var hourandminute $hCaptura
     *
     * @Column(name="h_captura", type="hourandminute", nullable=true)
     */
    public $hCaptura;

    /**
     * @var hourandminute $hAutcxc
     *
     * @Column(name="h_autcxc", type="hourandminute", nullable=true)
     */
    public $hAutcxc;

    /**
     * @var hourandminute $hAutpre
     *
     * @Column(name="h_autpre", type="hourandminute", nullable=true)
     */
    public $hAutpre;

    /**
     * @var hourandminute $hAutger
     *
     * @Column(name="h_autger", type="hourandminute", nullable=true)
     */
    public $hAutger;

    /**
     * @var hourandminute $hLibera
     *
     * @Column(name="h_libera", type="hourandminute", nullable=true)
     */
    public $hLibera;

    /**
     * @var hourandminute $hAsigna
     *
     * @Column(name="h_asigna", type="hourandminute", nullable=true)
     */
    public $hAsigna;

    /**
     * @var integer $numCaj
     *
     * @Column(name="num_caj", type="integer", nullable=true)
     */
    public $numCaj;

    /**
     * @var decimal $volTot
     *
     * @Column(name="vol_tot", type="decimal", nullable=true)
     */
    public $volTot;

    /**
     * @var decimal $pesTot
     *
     * @Column(name="pes_tot", type="decimal", nullable=true)
     */
    public $pesTot;

    /**
     * @var string $pedImp
     *
     * @Column(name="ped_imp", type="string", length=1, nullable=true)
     */
    public $pedImp;

    /**
     * @var string $cveVje
     *
     * @Column(name="cve_vje", type="string", length=6, nullable=true)
     */
    public $cveVje;

    /**
     * @var string $numRep
     *
     * @Column(name="num_rep", type="string", length=2, nullable=true)
     */
    public $numRep;

    /**
     * @var string $codImp5
     *
     * @Column(name="cod_imp5", type="string", length=2, nullable=true)
     */
    public $codImp5;

    /**
     * @var decimal $subImp5
     *
     * @Column(name="sub_imp5", type="decimal", nullable=true)
     */
    public $subImp5;

    /**
     * @var decimal $dctImp5
     *
     * @Column(name="dct_imp5", type="decimal", nullable=true)
     */
    public $dctImp5;

    /**
     * @var string $codImp6
     *
     * @Column(name="cod_imp6", type="string", length=2, nullable=true)
     */
    public $codImp6;

    /**
     * @var decimal $subImp6
     *
     * @Column(name="sub_imp6", type="decimal", nullable=true)
     */
    public $subImp6;

    /**
     * @var decimal $dctImp6
     *
     * @Column(name="dct_imp6", type="decimal", nullable=true)
     */
    public $dctImp6;

    /**
     * @var string $codImp7
     *
     * @Column(name="cod_imp7", type="string", length=2, nullable=true)
     */
    public $codImp7;

    /**
     * @var decimal $subImp7
     *
     * @Column(name="sub_imp7", type="decimal", nullable=true)
     */
    public $subImp7;

    /**
     * @var decimal $dctImp7
     *
     * @Column(name="dct_imp7", type="decimal", nullable=true)
     */
    public $dctImp7;

    /**
     * @var string $codImp8
     *
     * @Column(name="cod_imp8", type="string", length=2, nullable=true)
     */
    public $codImp8;

    /**
     * @var decimal $subImp8
     *
     * @Column(name="sub_imp8", type="decimal", nullable=true)
     */
    public $subImp8;

    /**
     * @var decimal $dctImp8
     *
     * @Column(name="dct_imp8", type="decimal", nullable=true)
     */
    public $dctImp8;

    /**
     * @var string $codImp9
     *
     * @Column(name="cod_imp9", type="string", length=2, nullable=true)
     */
    public $codImp9;

    /**
     * @var decimal $subImp9
     *
     * @Column(name="sub_imp9", type="decimal", nullable=true)
     */
    public $subImp9;

    /**
     * @var decimal $dctImp9
     *
     * @Column(name="dct_imp9", type="decimal", nullable=true)
     */
    public $dctImp9;

    /**
     * @var decimal $dctCom
     *
     * @Column(name="dct_com", type="decimal", nullable=true)
     */
    public $dctCom;

    /**
     * @var decimal $dctVta
     *
     * @Column(name="dct_vta", type="decimal", nullable=true)
     */
    public $dctVta;

    /**
     * @var decimal $cosRea
     *
     * @Column(name="cos_rea", type="decimal", nullable=true)
     */
    public $cosRea;

    /**
     * @var decimal $dctCor
     *
     * @Column(name="dct_cor", type="decimal", nullable=true)
     */
    public $dctCor;

    /**
     * @var string $mtoPag
     *
     * @Column(name="mto_pag", type="string", length=2, nullable=true)
     */
    public $mtoPag;

    /**
     * Set folio
     *
     * @param string $folio
     */
    public function setFolio($folio)
    {
        $this->folio = $folio;
    }

    /**
     * Get folio
     *
     * @return string $folio
     */
    public function getFolio()
    {
        return $this->folio;
    }

    /**
     * Set fVenta
     *
     * @param date $fVenta
     */
    public function setFVenta($fVenta)
    {
        $this->fVenta = $fVenta;
    }

    /**
     * Get fVenta
     *
     * @return date $fVenta
     */
    public function getFVenta()
    {
        return $this->fVenta;
    }

    /**
     * Set fVencim
     *
     * @param date $fVencim
     */
    public function setFVencim($fVencim)
    {
        $this->fVencim = $fVencim;
    }

    /**
     * Get fVencim
     *
     * @return date $fVencim
     */
    public function getFVencim()
    {
        return $this->fVencim;
    }

    /**
     * Set fSurte
     *
     * @param date $fSurte
     */
    public function setFSurte($fSurte)
    {
        $this->fSurte = $fSurte;
    }

    /**
     * Get fSurte
     *
     * @return date $fSurte
     */
    public function getFSurte()
    {
        return $this->fSurte;
    }

    /**
     * Set cveCte
     *
     * @param string $cveCte
     */
    public function setCveCte($cveCte)
    {
        $this->cveCte = $cveCte;
    }

    /**
     * Get cveCte
     *
     * @return string $cveCte
     */
    public function getCveCte()
    {
        return $this->cveCte;
    }

    /**
     * Set cveCns
     *
     * @param string $cveCns
     */
    public function setCveCns($cveCns)
    {
        $this->cveCns = $cveCns;
    }

    /**
     * Get cveCns
     *
     * @return string $cveCns
     */
    public function getCveCns()
    {
        return $this->cveCns;
    }

    /**
     * Set cveAlm
     *
     * @param string $cveAlm
     */
    public function setCveAlm($cveAlm)
    {
        $this->cveAlm = $cveAlm;
    }

    /**
     * Get cveAlm
     *
     * @return string $cveAlm
     */
    public function getCveAlm()
    {
        return $this->cveAlm;
    }

    /**
     * Set cveVnd
     *
     * @param string $cveVnd
     */
    public function setCveVnd($cveVnd)
    {
        $this->cveVnd = $cveVnd;
    }

    /**
     * Get cveVnd
     *
     * @return string $cveVnd
     */
    public function getCveVnd()
    {
        return $this->cveVnd;
    }

    /**
     * Set cveRep
     *
     * @param string $cveRep
     */
    public function setCveRep($cveRep)
    {
        $this->cveRep = $cveRep;
    }

    /**
     * Get cveRep
     *
     * @return string $cveRep
     */
    public function getCveRep()
    {
        return $this->cveRep;
    }

    /**
     * Set refEmb
     *
     * @param string $refEmb
     */
    public function setRefEmb($refEmb)
    {
        $this->refEmb = $refEmb;
    }

    /**
     * Get refEmb
     *
     * @return string $refEmb
     */
    public function getRefEmb()
    {
        return $this->refEmb;
    }

    /**
     * Set refere
     *
     * @param string $refere
     */
    public function setRefere($refere)
    {
        $this->refere = $refere;
    }

    /**
     * Get refere
     *
     * @return string $refere
     */
    public function getRefere()
    {
        return $this->refere;
    }

    /**
     * Set nombre
     *
     * @param string $nombre
     */
    public function setNombre($nombre)
    {
        $this->nombre = $nombre;
    }

    /**
     * Get nombre
     *
     * @return string $nombre
     */
    public function getNombre()
    {
        return $this->nombre;
    }

    /**
     * Set domici
     *
     * @param string $domici
     */
    public function setDomici($domici)
    {
        $this->domici = $domici;
    }

    /**
     * Get domici
     *
     * @return string $domici
     */
    public function getDomici()
    {
        return $this->domici;
    }

    /**
     * Set coloni
     *
     * @param string $coloni
     */
    public function setColoni($coloni)
    {
        $this->coloni = $coloni;
    }

    /**
     * Get coloni
     *
     * @return string $coloni
     */
    public function getColoni()
    {
        return $this->coloni;
    }

    /**
     * Set munici
     *
     * @param string $munici
     */
    public function setMunici($munici)
    {
        $this->munici = $munici;
    }

    /**
     * Get munici
     *
     * @return string $munici
     */
    public function getMunici()
    {
        return $this->munici;
    }

    /**
     * Set estado
     *
     * @param string $estado
     */
    public function setEstado($estado)
    {
        $this->estado = $estado;
    }

    /**
     * Get estado
     *
     * @return string $estado
     */
    public function getEstado()
    {
        return $this->estado;
    }

    /**
     * Set pais
     *
     * @param string $pais
     */
    public function setPais($pais)
    {
        $this->pais = $pais;
    }

    /**
     * Get pais
     *
     * @return string $pais
     */
    public function getPais()
    {
        return $this->pais;
    }

    /**
     * Set rfc
     *
     * @param string $rfc
     */
    public function setRfc($rfc)
    {
        $this->rfc = $rfc;
    }

    /**
     * Get rfc
     *
     * @return string $rfc
     */
    public function getRfc()
    {
        return $this->rfc;
    }

    /**
     * Set subtot
     *
     * @param decimal $subtot
     */
    public function setSubtot($subtot)
    {
        $this->subtot = $subtot;
    }

    /**
     * Get subtot
     *
     * @return decimal $subtot
     */
    public function getSubtot()
    {
        return $this->subtot;
    }

    /**
     * Set impues
     *
     * @param decimal $impues
     */
    public function setImpues($impues)
    {
        $this->impues = $impues;
    }

    /**
     * Get impues
     *
     * @return decimal $impues
     */
    public function getImpues()
    {
        return $this->impues;
    }

    /**
     * Set total
     *
     * @param decimal $total
     */
    public function setTotal($total)
    {
        $this->total = $total;
    }

    /**
     * Get total
     *
     * @return decimal $total
     */
    public function getTotal()
    {
        return $this->total;
    }

    /**
     * Set descto
     *
     * @param decimal $descto
     */
    public function setDescto($descto)
    {
        $this->descto = $descto;
    }

    /**
     * Get descto
     *
     * @return decimal $descto
     */
    public function getDescto()
    {
        return $this->descto;
    }

    /**
     * Set saldo
     *
     * @param decimal $saldo
     */
    public function setSaldo($saldo)
    {
        $this->saldo = $saldo;
    }

    /**
     * Get saldo
     *
     * @return decimal $saldo
     */
    public function getSaldo()
    {
        return $this->saldo;
    }

    /**
     * Set costo
     *
     * @param decimal $costo
     */
    public function setCosto($costo)
    {
        $this->costo = $costo;
    }

    /**
     * Get costo
     *
     * @return decimal $costo
     */
    public function getCosto()
    {
        return $this->costo;
    }

    /**
     * Set costop
     *
     * @param decimal $costop
     */
    public function setCostop($costop)
    {
        $this->costop = $costop;
    }

    /**
     * Get costop
     *
     * @return decimal $costop
     */
    public function getCostop()
    {
        return $this->costop;
    }

    /**
     * Set conApl
     *
     * @param string $conApl
     */
    public function setConApl($conApl)
    {
        $this->conApl = $conApl;
    }

    /**
     * Get conApl
     *
     * @return string $conApl
     */
    public function getConApl()
    {
        return $this->conApl;
    }

    /**
     * Set folApl
     *
     * @param string $folApl
     */
    public function setFolApl($folApl)
    {
        $this->folApl = $folApl;
    }

    /**
     * Get folApl
     *
     * @return string $folApl
     */
    public function getFolApl()
    {
        return $this->folApl;
    }

    /**
     * Set status
     *
     * @param string $status
     */
    public function setStatus($status)
    {
        $this->status = $status;
    }

    /**
     * Get status
     *
     * @return string $status
     */
    public function getStatus()
    {
        return $this->status;
    }

    /**
     * Set conPag
     *
     * @param string $conPag
     */
    public function setConPag($conPag)
    {
        $this->conPag = $conPag;
    }

    /**
     * Get conPag
     *
     * @return string $conPag
     */
    public function getConPag()
    {
        return $this->conPag;
    }

    /**
     * Set impDes
     *
     * @param string $impDes
     */
    public function setImpDes($impDes)
    {
        $this->impDes = $impDes;
    }

    /**
     * Get impDes
     *
     * @return string $impDes
     */
    public function getImpDes()
    {
        return $this->impDes;
    }

    /**
     * Set cargos1
     *
     * @param decimal $cargos1
     */
    public function setCargos1($cargos1)
    {
        $this->cargos1 = $cargos1;
    }

    /**
     * Get cargos1
     *
     * @return decimal $cargos1
     */
    public function getCargos1()
    {
        return $this->cargos1;
    }

    /**
     * Set cargos2
     *
     * @param decimal $cargos2
     */
    public function setCargos2($cargos2)
    {
        $this->cargos2 = $cargos2;
    }

    /**
     * Get cargos2
     *
     * @return decimal $cargos2
     */
    public function getCargos2()
    {
        return $this->cargos2;
    }

    /**
     * Set cargos3
     *
     * @param decimal $cargos3
     */
    public function setCargos3($cargos3)
    {
        $this->cargos3 = $cargos3;
    }

    /**
     * Get cargos3
     *
     * @return decimal $cargos3
     */
    public function getCargos3()
    {
        return $this->cargos3;
    }

    /**
     * Set cargos4
     *
     * @param decimal $cargos4
     */
    public function setCargos4($cargos4)
    {
        $this->cargos4 = $cargos4;
    }

    /**
     * Get cargos4
     *
     * @return decimal $cargos4
     */
    public function getCargos4()
    {
        return $this->cargos4;
    }

    /**
     * Set cargos5
     *
     * @param decimal $cargos5
     */
    public function setCargos5($cargos5)
    {
        $this->cargos5 = $cargos5;
    }

    /**
     * Get cargos5
     *
     * @return decimal $cargos5
     */
    public function getCargos5()
    {
        return $this->cargos5;
    }

    /**
     * Set obser1
     *
     * @param string $obser1
     */
    public function setObser1($obser1)
    {
        $this->obser1 = $obser1;
    }

    /**
     * Get obser1
     *
     * @return string $obser1
     */
    public function getObser1()
    {
        return $this->obser1;
    }

    /**
     * Set obser2
     *
     * @param string $obser2
     */
    public function setObser2($obser2)
    {
        $this->obser2 = $obser2;
    }

    /**
     * Get obser2
     *
     * @return string $obser2
     */
    public function getObser2()
    {
        return $this->obser2;
    }

    /**
     * Set obser3
     *
     * @param string $obser3
     */
    public function setObser3($obser3)
    {
        $this->obser3 = $obser3;
    }

    /**
     * Get obser3
     *
     * @return string $obser3
     */
    public function getObser3()
    {
        return $this->obser3;
    }

    /**
     * Set obser4
     *
     * @param string $obser4
     */
    public function setObser4($obser4)
    {
        $this->obser4 = $obser4;
    }

    /**
     * Get obser4
     *
     * @return string $obser4
     */
    public function getObser4()
    {
        return $this->obser4;
    }

    /**
     * Set cveMon
     *
     * @param string $cveMon
     */
    public function setCveMon($cveMon)
    {
        $this->cveMon = $cveMon;
    }

    /**
     * Get cveMon
     *
     * @return string $cveMon
     */
    public function getCveMon()
    {
        return $this->cveMon;
    }

    /**
     * Set tipCam
     *
     * @param decimal $tipCam
     */
    public function setTipCam($tipCam)
    {
        $this->tipCam = $tipCam;
    }

    /**
     * Get tipCam
     *
     * @return decimal $tipCam
     */
    public function getTipCam()
    {
        return $this->tipCam;
    }

    /**
     * Set codImp1
     *
     * @param string $codImp1
     */
    public function setCodImp1($codImp1)
    {
        $this->codImp1 = $codImp1;
    }

    /**
     * Get codImp1
     *
     * @return string $codImp1
     */
    public function getCodImp1()
    {
        return $this->codImp1;
    }

    /**
     * Set subImp1
     *
     * @param decimal $subImp1
     */
    public function setSubImp1($subImp1)
    {
        $this->subImp1 = $subImp1;
    }

    /**
     * Get subImp1
     *
     * @return decimal $subImp1
     */
    public function getSubImp1()
    {
        return $this->subImp1;
    }

    /**
     * Set dctImp1
     *
     * @param decimal $dctImp1
     */
    public function setDctImp1($dctImp1)
    {
        $this->dctImp1 = $dctImp1;
    }

    /**
     * Get dctImp1
     *
     * @return decimal $dctImp1
     */
    public function getDctImp1()
    {
        return $this->dctImp1;
    }

    /**
     * Set codImp2
     *
     * @param string $codImp2
     */
    public function setCodImp2($codImp2)
    {
        $this->codImp2 = $codImp2;
    }

    /**
     * Get codImp2
     *
     * @return string $codImp2
     */
    public function getCodImp2()
    {
        return $this->codImp2;
    }

    /**
     * Set subImp2
     *
     * @param decimal $subImp2
     */
    public function setSubImp2($subImp2)
    {
        $this->subImp2 = $subImp2;
    }

    /**
     * Get subImp2
     *
     * @return decimal $subImp2
     */
    public function getSubImp2()
    {
        return $this->subImp2;
    }

    /**
     * Set dctImp2
     *
     * @param decimal $dctImp2
     */
    public function setDctImp2($dctImp2)
    {
        $this->dctImp2 = $dctImp2;
    }

    /**
     * Get dctImp2
     *
     * @return decimal $dctImp2
     */
    public function getDctImp2()
    {
        return $this->dctImp2;
    }

    /**
     * Set codImp3
     *
     * @param string $codImp3
     */
    public function setCodImp3($codImp3)
    {
        $this->codImp3 = $codImp3;
    }

    /**
     * Get codImp3
     *
     * @return string $codImp3
     */
    public function getCodImp3()
    {
        return $this->codImp3;
    }

    /**
     * Set subImp3
     *
     * @param decimal $subImp3
     */
    public function setSubImp3($subImp3)
    {
        $this->subImp3 = $subImp3;
    }

    /**
     * Get subImp3
     *
     * @return decimal $subImp3
     */
    public function getSubImp3()
    {
        return $this->subImp3;
    }

    /**
     * Set dctImp3
     *
     * @param decimal $dctImp3
     */
    public function setDctImp3($dctImp3)
    {
        $this->dctImp3 = $dctImp3;
    }

    /**
     * Get dctImp3
     *
     * @return decimal $dctImp3
     */
    public function getDctImp3()
    {
        return $this->dctImp3;
    }

    /**
     * Set codImp4
     *
     * @param string $codImp4
     */
    public function setCodImp4($codImp4)
    {
        $this->codImp4 = $codImp4;
    }

    /**
     * Get codImp4
     *
     * @return string $codImp4
     */
    public function getCodImp4()
    {
        return $this->codImp4;
    }

    /**
     * Set subImp4
     *
     * @param decimal $subImp4
     */
    public function setSubImp4($subImp4)
    {
        $this->subImp4 = $subImp4;
    }

    /**
     * Get subImp4
     *
     * @return decimal $subImp4
     */
    public function getSubImp4()
    {
        return $this->subImp4;
    }

    /**
     * Set dctImp4
     *
     * @param decimal $dctImp4
     */
    public function setDctImp4($dctImp4)
    {
        $this->dctImp4 = $dctImp4;
    }

    /**
     * Get dctImp4
     *
     * @return decimal $dctImp4
     */
    public function getDctImp4()
    {
        return $this->dctImp4;
    }

    /**
     * Set conInv
     *
     * @param string $conInv
     */
    public function setConInv($conInv)
    {
        $this->conInv = $conInv;
    }

    /**
     * Get conInv
     *
     * @return string $conInv
     */
    public function getConInv()
    {
        return $this->conInv;
    }

    /**
     * Set uCaptura
     *
     * @param smallint $uCaptura
     */
    public function setUCaptura($uCaptura)
    {
        $this->uCaptura = $uCaptura;
    }

    /**
     * Get uCaptura
     *
     * @return smallint $uCaptura
     */
    public function getUCaptura()
    {
        return $this->uCaptura;
    }

    /**
     * Set uAutcxc
     *
     * @param smallint $uAutcxc
     */
    public function setUAutcxc($uAutcxc)
    {
        $this->uAutcxc = $uAutcxc;
    }

    /**
     * Get uAutcxc
     *
     * @return smallint $uAutcxc
     */
    public function getUAutcxc()
    {
        return $this->uAutcxc;
    }

    /**
     * Set uAutpre
     *
     * @param smallint $uAutpre
     */
    public function setUAutpre($uAutpre)
    {
        $this->uAutpre = $uAutpre;
    }

    /**
     * Get uAutpre
     *
     * @return smallint $uAutpre
     */
    public function getUAutpre()
    {
        return $this->uAutpre;
    }

    /**
     * Set uAutger
     *
     * @param smallint $uAutger
     */
    public function setUAutger($uAutger)
    {
        $this->uAutger = $uAutger;
    }

    /**
     * Get uAutger
     *
     * @return smallint $uAutger
     */
    public function getUAutger()
    {
        return $this->uAutger;
    }

    /**
     * Set uLibera
     *
     * @param smallint $uLibera
     */
    public function setULibera($uLibera)
    {
        $this->uLibera = $uLibera;
    }

    /**
     * Get uLibera
     *
     * @return smallint $uLibera
     */
    public function getULibera()
    {
        return $this->uLibera;
    }

    /**
     * Set uAsigna
     *
     * @param smallint $uAsigna
     */
    public function setUAsigna($uAsigna)
    {
        $this->uAsigna = $uAsigna;
    }

    /**
     * Get uAsigna
     *
     * @return smallint $uAsigna
     */
    public function getUAsigna()
    {
        return $this->uAsigna;
    }

    /**
     * Set fCaptura
     *
     * @param date $fCaptura
     */
    public function setFCaptura($fCaptura)
    {
        $this->fCaptura = $fCaptura;
    }

    /**
     * Get fCaptura
     *
     * @return date $fCaptura
     */
    public function getFCaptura()
    {
        return $this->fCaptura;
    }

    /**
     * Set fAutcxc
     *
     * @param date $fAutcxc
     */
    public function setFAutcxc($fAutcxc)
    {
        $this->fAutcxc = $fAutcxc;
    }

    /**
     * Get fAutcxc
     *
     * @return date $fAutcxc
     */
    public function getFAutcxc()
    {
        return $this->fAutcxc;
    }

    /**
     * Set fAutpre
     *
     * @param date $fAutpre
     */
    public function setFAutpre($fAutpre)
    {
        $this->fAutpre = $fAutpre;
    }

    /**
     * Get fAutpre
     *
     * @return date $fAutpre
     */
    public function getFAutpre()
    {
        return $this->fAutpre;
    }

    /**
     * Set fAutger
     *
     * @param date $fAutger
     */
    public function setFAutger($fAutger)
    {
        $this->fAutger = $fAutger;
    }

    /**
     * Get fAutger
     *
     * @return date $fAutger
     */
    public function getFAutger()
    {
        return $this->fAutger;
    }

    /**
     * Set fLibera
     *
     * @param date $fLibera
     */
    public function setFLibera($fLibera)
    {
        $this->fLibera = $fLibera;
    }

    /**
     * Get fLibera
     *
     * @return date $fLibera
     */
    public function getFLibera()
    {
        return $this->fLibera;
    }

    /**
     * Set fAsigna
     *
     * @param date $fAsigna
     */
    public function setFAsigna($fAsigna)
    {
        $this->fAsigna = $fAsigna;
    }

    /**
     * Get fAsigna
     *
     * @return date $fAsigna
     */
    public function getFAsigna()
    {
        return $this->fAsigna;
    }

    /**
     * Set hCaptura
     *
     * @param hourandminute $hCaptura
     */
    public function setHCaptura($hCaptura)
    {
        $this->hCaptura = $hCaptura;
    }

    /**
     * Get hCaptura
     *
     * @return hourandminute $hCaptura
     */
    public function getHCaptura()
    {
        return $this->hCaptura;
    }

    /**
     * Set hAutcxc
     *
     * @param hourandminute $hAutcxc
     */
    public function setHAutcxc($hAutcxc)
    {
        $this->hAutcxc = $hAutcxc;
    }

    /**
     * Get hAutcxc
     *
     * @return hourandminute $hAutcxc
     */
    public function getHAutcxc()
    {
        return $this->hAutcxc;
    }

    /**
     * Set hAutpre
     *
     * @param hourandminute $hAutpre
     */
    public function setHAutpre($hAutpre)
    {
        $this->hAutpre = $hAutpre;
    }

    /**
     * Get hAutpre
     *
     * @return hourandminute $hAutpre
     */
    public function getHAutpre()
    {
        return $this->hAutpre;
    }

    /**
     * Set hAutger
     *
     * @param hourandminute $hAutger
     */
    public function setHAutger($hAutger)
    {
        $this->hAutger = $hAutger;
    }

    /**
     * Get hAutger
     *
     * @return hourandminute $hAutger
     */
    public function getHAutger()
    {
        return $this->hAutger;
    }

    /**
     * Set hLibera
     *
     * @param hourandminute $hLibera
     */
    public function setHLibera($hLibera)
    {
        $this->hLibera = $hLibera;
    }

    /**
     * Get hLibera
     *
     * @return hourandminute $hLibera
     */
    public function getHLibera()
    {
        return $this->hLibera;
    }

    /**
     * Set hAsigna
     *
     * @param hourandminute $hAsigna
     */
    public function setHAsigna($hAsigna)
    {
        $this->hAsigna = $hAsigna;
    }

    /**
     * Get hAsigna
     *
     * @return hourandminute $hAsigna
     */
    public function getHAsigna()
    {
        return $this->hAsigna;
    }

    /**
     * Set numCaj
     *
     * @param integer $numCaj
     */
    public function setNumCaj($numCaj)
    {
        $this->numCaj = $numCaj;
    }

    /**
     * Get numCaj
     *
     * @return integer $numCaj
     */
    public function getNumCaj()
    {
        return $this->numCaj;
    }

    /**
     * Set volTot
     *
     * @param decimal $volTot
     */
    public function setVolTot($volTot)
    {
        $this->volTot = $volTot;
    }

    /**
     * Get volTot
     *
     * @return decimal $volTot
     */
    public function getVolTot()
    {
        return $this->volTot;
    }

    /**
     * Set pesTot
     *
     * @param decimal $pesTot
     */
    public function setPesTot($pesTot)
    {
        $this->pesTot = $pesTot;
    }

    /**
     * Get pesTot
     *
     * @return decimal $pesTot
     */
    public function getPesTot()
    {
        return $this->pesTot;
    }

    /**
     * Set pedImp
     *
     * @param string $pedImp
     */
    public function setPedImp($pedImp)
    {
        $this->pedImp = $pedImp;
    }

    /**
     * Get pedImp
     *
     * @return string $pedImp
     */
    public function getPedImp()
    {
        return $this->pedImp;
    }

    /**
     * Set cveVje
     *
     * @param string $cveVje
     */
    public function setCveVje($cveVje)
    {
        $this->cveVje = $cveVje;
    }

    /**
     * Get cveVje
     *
     * @return string $cveVje
     */
    public function getCveVje()
    {
        return $this->cveVje;
    }

    /**
     * Set numRep
     *
     * @param string $numRep
     */
    public function setNumRep($numRep)
    {
        $this->numRep = $numRep;
    }

    /**
     * Get numRep
     *
     * @return string $numRep
     */
    public function getNumRep()
    {
        return $this->numRep;
    }

    /**
     * Set codImp5
     *
     * @param string $codImp5
     */
    public function setCodImp5($codImp5)
    {
        $this->codImp5 = $codImp5;
    }

    /**
     * Get codImp5
     *
     * @return string $codImp5
     */
    public function getCodImp5()
    {
        return $this->codImp5;
    }

    /**
     * Set subImp5
     *
     * @param decimal $subImp5
     */
    public function setSubImp5($subImp5)
    {
        $this->subImp5 = $subImp5;
    }

    /**
     * Get subImp5
     *
     * @return decimal $subImp5
     */
    public function getSubImp5()
    {
        return $this->subImp5;
    }

    /**
     * Set dctImp5
     *
     * @param decimal $dctImp5
     */
    public function setDctImp5($dctImp5)
    {
        $this->dctImp5 = $dctImp5;
    }

    /**
     * Get dctImp5
     *
     * @return decimal $dctImp5
     */
    public function getDctImp5()
    {
        return $this->dctImp5;
    }

    /**
     * Set codImp6
     *
     * @param string $codImp6
     */
    public function setCodImp6($codImp6)
    {
        $this->codImp6 = $codImp6;
    }

    /**
     * Get codImp6
     *
     * @return string $codImp6
     */
    public function getCodImp6()
    {
        return $this->codImp6;
    }

    /**
     * Set subImp6
     *
     * @param decimal $subImp6
     */
    public function setSubImp6($subImp6)
    {
        $this->subImp6 = $subImp6;
    }

    /**
     * Get subImp6
     *
     * @return decimal $subImp6
     */
    public function getSubImp6()
    {
        return $this->subImp6;
    }

    /**
     * Set dctImp6
     *
     * @param decimal $dctImp6
     */
    public function setDctImp6($dctImp6)
    {
        $this->dctImp6 = $dctImp6;
    }

    /**
     * Get dctImp6
     *
     * @return decimal $dctImp6
     */
    public function getDctImp6()
    {
        return $this->dctImp6;
    }

    /**
     * Set codImp7
     *
     * @param string $codImp7
     */
    public function setCodImp7($codImp7)
    {
        $this->codImp7 = $codImp7;
    }

    /**
     * Get codImp7
     *
     * @return string $codImp7
     */
    public function getCodImp7()
    {
        return $this->codImp7;
    }

    /**
     * Set subImp7
     *
     * @param decimal $subImp7
     */
    public function setSubImp7($subImp7)
    {
        $this->subImp7 = $subImp7;
    }

    /**
     * Get subImp7
     *
     * @return decimal $subImp7
     */
    public function getSubImp7()
    {
        return $this->subImp7;
    }

    /**
     * Set dctImp7
     *
     * @param decimal $dctImp7
     */
    public function setDctImp7($dctImp7)
    {
        $this->dctImp7 = $dctImp7;
    }

    /**
     * Get dctImp7
     *
     * @return decimal $dctImp7
     */
    public function getDctImp7()
    {
        return $this->dctImp7;
    }

    /**
     * Set codImp8
     *
     * @param string $codImp8
     */
    public function setCodImp8($codImp8)
    {
        $this->codImp8 = $codImp8;
    }

    /**
     * Get codImp8
     *
     * @return string $codImp8
     */
    public function getCodImp8()
    {
        return $this->codImp8;
    }

    /**
     * Set subImp8
     *
     * @param decimal $subImp8
     */
    public function setSubImp8($subImp8)
    {
        $this->subImp8 = $subImp8;
    }

    /**
     * Get subImp8
     *
     * @return decimal $subImp8
     */
    public function getSubImp8()
    {
        return $this->subImp8;
    }

    /**
     * Set dctImp8
     *
     * @param decimal $dctImp8
     */
    public function setDctImp8($dctImp8)
    {
        $this->dctImp8 = $dctImp8;
    }

    /**
     * Get dctImp8
     *
     * @return decimal $dctImp8
     */
    public function getDctImp8()
    {
        return $this->dctImp8;
    }

    /**
     * Set codImp9
     *
     * @param string $codImp9
     */
    public function setCodImp9($codImp9)
    {
        $this->codImp9 = $codImp9;
    }

    /**
     * Get codImp9
     *
     * @return string $codImp9
     */
    public function getCodImp9()
    {
        return $this->codImp9;
    }

    /**
     * Set subImp9
     *
     * @param decimal $subImp9
     */
    public function setSubImp9($subImp9)
    {
        $this->subImp9 = $subImp9;
    }

    /**
     * Get subImp9
     *
     * @return decimal $subImp9
     */
    public function getSubImp9()
    {
        return $this->subImp9;
    }

    /**
     * Set dctImp9
     *
     * @param decimal $dctImp9
     */
    public function setDctImp9($dctImp9)
    {
        $this->dctImp9 = $dctImp9;
    }

    /**
     * Get dctImp9
     *
     * @return decimal $dctImp9
     */
    public function getDctImp9()
    {
        return $this->dctImp9;
    }

    /**
     * Set dctCom
     *
     * @param decimal $dctCom
     */
    public function setDctCom($dctCom)
    {
        $this->dctCom = $dctCom;
    }

    /**
     * Get dctCom
     *
     * @return decimal $dctCom
     */
    public function getDctCom()
    {
        return $this->dctCom;
    }

    /**
     * Set dctVta
     *
     * @param decimal $dctVta
     */
    public function setDctVta($dctVta)
    {
        $this->dctVta = $dctVta;
    }

    /**
     * Get dctVta
     *
     * @return decimal $dctVta
     */
    public function getDctVta()
    {
        return $this->dctVta;
    }

    /**
     * Set cosRea
     *
     * @param decimal $cosRea
     */
    public function setCosRea($cosRea)
    {
        $this->cosRea = $cosRea;
    }

    /**
     * Get cosRea
     *
     * @return decimal $cosRea
     */
    public function getCosRea()
    {
        return $this->cosRea;
    }

    /**
     * Set dctCor
     *
     * @param decimal $dctCor
     */
    public function setDctCor($dctCor)
    {
        $this->dctCor = $dctCor;
    }

    /**
     * Get dctCor
     *
     * @return decimal $dctCor
     */
    public function getDctCor()
    {
        return $this->dctCor;
    }
    
    /**
     * Set mtoPag
     *
     * @param string $mtoPag
     */
    public function setMtoPag($mtoPag)
    {
        $this->mtoPag = $mtoPag;
    }
    
    /**
     * Get mtoPag
     *
     * @return string $mtoPag
     */
    public function getMtoPag()
    {
        return $this->mtoPag;
    }
}